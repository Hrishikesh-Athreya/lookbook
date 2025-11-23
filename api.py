import uuid
import random
import asyncio
from typing import List, Literal, Optional

import asyncpg
import httpx
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, HttpUrl

import fal_client  # pip install fal-client

from nemotron import rewrite_with_nemotron

# --- Environment configuration ---
PG_DSN = ""

# Supabase
SUPABASE_URL = ""
SUPABASE_ANON_KEY = ""
SUPABASE_BUCKET = ""

# ---- Pydantic models ----
class PromptItem(BaseModel):
    type: Literal["ad", "promotion"]
    model_id: str = Field(..., description="FAL model id, e.g. 'fal-ai/alpha-image-232/edit-image'")
    prompt: str
    product_image_url: Optional[HttpUrl] = None
    promotional_text: Optional[str] = None

class GenerateRequest(BaseModel):
    prompts: List[PromptItem]

class GenerateResponse(BaseModel):
    __root__: List[HttpUrl]

# ---- FastAPI app ----
app = FastAPI(title="AI Ad Creator", version="1.1.0")

# Globals
pg_pool: asyncpg.Pool = None  # type: ignore
http_client: httpx.AsyncClient = None  # type: ignore
fal_semaphore = asyncio.Semaphore(1)  # Max 2 FAL calls in parallel

def _extract_first_url(result: dict) -> str:
    if not result:
        raise RuntimeError("Empty FAL result.")

    images = result.get("images")
    if isinstance(images, list) and images:
        u = images[0].get("url")
        if u: return u

    image = result.get("image")
    if isinstance(image, dict):
        u = image.get("url")
        if u: return u

    rr = result.get("result")
    if isinstance(rr, dict):
        imlist = rr.get("images")
        if isinstance(imlist, list) and imlist:
            u = imlist[0].get("url")
            if u: return u
        im = rr.get("image")
        if isinstance(im, dict):
            u = im.get("url")
            if u: return u

    def walk(x):
        if isinstance(x, dict):
            for v in x.values():
                u = walk(v)
                if u: return u
        elif isinstance(x, list):
            for v in x:
                u = walk(v)
                if u: return u
        elif isinstance(x, str) and x.startswith(("http://", "https://", "file://", "/")):
            return x
        return None

    u = walk(result)
    if not u:
        print("FAL result keys:", list(result.keys()))
        raise RuntimeError("Could not find an image URL in FAL result.")
    return u


# ---- Supabase minimal client (REST) ----
def _supabase_storage_upload_headers():
    return {
        "Authorization": f"Bearer {SUPABASE_ANON_KEY}",
        "apikey": SUPABASE_ANON_KEY,
        "x-upsert": "true",
        "Content-Type": "application/octet-stream",
    }

async def supabase_upload_bytes(path: str, data: bytes) -> str:
    storage_url = f"{SUPABASE_URL}/storage/v1/object/{SUPABASE_BUCKET}/{path}"
    r = await http_client.put(storage_url, headers=_supabase_storage_upload_headers(), content=data, timeout=120.0)
    if r.status_code not in (200, 201):
        raise HTTPException(status_code=500, detail=f"Supabase upload failed: {r.text}")
    # Public URL (bucket should be public; otherwise generate a signed URL instead)
    return f"{SUPABASE_URL}/storage/v1/object/public/{SUPABASE_BUCKET}/{path}"

# ---- DB ----
async def fetch_model_image_urls(model_identifier: str) -> List[str]:
    """
    Expects a table:
      CREATE TABLE model_images (
        model_id TEXT NOT NULL,
        image_url TEXT NOT NULL
      );
    """
    async with pg_pool.acquire() as conn:
        rows = await conn.fetch(
            "SELECT image_url FROM models WHERE model_id = $1",
            model_identifier,
        )
    return [r["image_url"] for r in rows]

# ---- HTTP helpers ----
async def download_bytes(url: str) -> bytes:
    r = await http_client.get(url, timeout=180.0)
    r.raise_for_status()
    return r.content

async def rehost_in_supabase(src_url: str) -> str:
    data = await download_bytes(src_url)
    # Detect extension from content-type if possible
    ext = "png"
    # You can inspect headers to refine this:
    # content_type = r.headers.get("Content-Type", "image/png")
    filename = f"{uuid.uuid4().hex}.{ext}"
    path = f"{filename}"
    return await supabase_upload_bytes(path, data)

# ---- FAL integration (blocking -> thread) ----
def _fal_subscribe_blocking(
    model_id: str,
    prompt: str,
    image_urls: List[str],
) -> dict:
    """
    Runs in a worker thread. Returns the raw result dict from fal_client.subscribe.
    """
    # Optional: collect logs; here we discard to keep API quiet.
    def on_queue_update(update):
        # If you'd like to capture logs, you could append to a list here.
        return

    result = fal_client.subscribe(
        model_id,
        arguments={
            "prompt": prompt,
            # mirror your sample arguments; tweak if your model needs others
            "image_size": "auto",
            "output_format": "png",
            "image_urls": image_urls,
        },
        with_logs=True,
        on_queue_update=on_queue_update,
    )
    return result

async def call_fal_generate(
    model_id: str,
    prompt: str,
    product_image_url: Optional[str],
    model_image_url: str,
) -> str:
    """
    Wraps fal_client.subscribe with concurrency limit (2).
    Builds image_urls as [product?, model].
    Extracts a result image URL from the response.
    """
    # Effective prompt (append promo text already upstream)
    images = [u for u in [product_image_url, model_image_url] if u]

    # Protect the blocking call with a semaphore and thread offload
    async with fal_semaphore:
        result = await asyncio.to_thread(_fal_subscribe_blocking, model_id, prompt, images)

    # Common shapes:
    #  - {"image": {"url": "..."}}
    #  - {"images": [{"url": "..."}, ...]}
    #  - {"url": "..."}
    return _extract_first_url(result)


# ---- per-item worker ----
async def process_prompt_item(item: PromptItem) -> str:
    # 1) Fetch candidate model images
    model_image_urls = await fetch_model_image_urls(item.model_id)
    if not model_image_urls:
        raise HTTPException(status_code=400, detail=f"No model images found for model_id='{item.model_id}'")
    chosen_model_image = random.choice(model_image_urls)

    # 2) Build effective prompt
    sanity_prompt = "Make sure there's only a single instance of the product; avoid duplicates."
    effective_prompt = item.prompt
    if item.type == "promotion" and item.promotional_text:
        effective_prompt = f"{item.prompt}\nIt should say: {item.promotional_text}. {sanity_prompt}"
    else:
        effective_prompt = f"{item.prompt}\n{sanity_prompt}"

    # >>> Run Nemotron rewrite before hitting FAL
    effective_prompt = await rewrite_with_nemotron(http_client, effective_prompt)

    # 3) FAL generate
    generated_url = await call_fal_generate(
        model_id=item.model_id,
        prompt=effective_prompt,
        product_image_url=str(item.product_image_url) if item.product_image_url else None,
        model_image_url=chosen_model_image,
    )

    # 4) Re-host in Supabase
    final_url = await rehost_in_supabase(generated_url)
    return final_url

# ---- API endpoint ----
@app.post("/generate-ads", response_model=GenerateResponse)
async def generate_ads(req: GenerateRequest):
    if not req.prompts:
        raise HTTPException(status_code=400, detail="prompts cannot be empty")

    tasks = [asyncio.create_task(process_prompt_item(item)) for item in req.prompts]
    try:
        results: List[str] = await asyncio.gather(*tasks)
    except HTTPException:
        for t in tasks:
            if not t.done():
                t.cancel()
        raise
    return GenerateResponse(__root__=results)

# ---- Lifecycle ----
@app.on_event("startup")
async def on_startup():
    global pg_pool, http_client
    pg_pool = await asyncpg.create_pool(dsn=PG_DSN, min_size=1, max_size=5)
    http_client = httpx.AsyncClient(timeout=180.0)

@app.on_event("shutdown")
async def on_shutdown():
    global pg_pool, http_client
    if http_client:
        await http_client.aclose()
    if pg_pool:
        await pg_pool.close()
