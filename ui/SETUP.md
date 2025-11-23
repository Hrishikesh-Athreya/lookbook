# Fashion AI Model Platform - Complete Setup Guide

## Overview

Complete setup guide for the AI-powered model marketplace platform with campaign builder, FLUX.2 integration, and royalty system.

## Prerequisites

### Required Software

- **Node.js 18+** - [Download](https://nodejs.org/)
- **Python 3.11+** - [Download](https://www.python.org/)
- **PostgreSQL 14+** - [Download](https://www.postgresql.org/)
- **Git** - [Download](https://git-scm.com/)

### API Keys Required

- **fal.ai API Key** - Get from [fal.ai](https://fal.ai)
- **AWS Credentials** (optional) - For S3 asset storage

## Part 1: Frontend Setup

### Step 1: Install Dependencies

```bash
# Navigate to project root
cd fashion-ai-model

# Install npm packages
npm install
```

This installs:

- React 18 + TypeScript
- Vite (dev server and build tool)
- Tailwind CSS 3.4.16
- Zustand (state management)
- React Router
- Framer Motion (animations)
- Fabric.js (text overlay editor)
- React Color (color picker)
- Axios (HTTP client)
- Lucide React (icons)

### Step 2: Configure Environment

Create `.env` in project root:

```env
VITE_API_BASE_URL=http://localhost:8000
```

### Step 3: Start Development Server

```bash
npm run dev
```

Frontend will be available at: **http://localhost:5173**

### Frontend Build Commands

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Part 2: Backend Setup

### Step 1: Create Virtual Environment

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate
```

### Step 2: Install Python Dependencies

```bash
pip install -r requirements.txt
```

This installs:

- FastAPI 0.109.0
- Uvicorn 0.27.0 (ASGI server)
- SQLAlchemy 2.0.25 (ORM)
- psycopg2-binary 2.9.9 (PostgreSQL driver)
- Alembic 1.13.1 (migrations)
- Pydantic 2.5.3 (validation)
- fal-client 0.4.1 (FLUX.2 API)
- Boto3 (AWS S3)
- Pillow (image processing)

### Step 3: Setup PostgreSQL Database

```bash
# Using createdb command:
createdb fashionai

# Or using psql:
psql -U postgres
CREATE DATABASE fashionai;
\q
```

### Step 4: Configure Environment Variables

Create `backend/.env`:

```env
# Database Connection
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/fashionai

# fal.ai API Key for FLUX.2
FAL_API_KEY=your_fal_api_key_here

# AWS S3 Configuration (Optional)
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_BUCKET_NAME=fashion-ai-assets
AWS_REGION=us-east-1

# CORS Origins (comma-separated)
CORS_ORIGINS=http://localhost:5173,http://localhost:3000

# Environment
ENVIRONMENT=development
DEBUG=true
```

### Step 5: Run Database Migrations

```bash
# Initialize Alembic (already done)
# alembic init alembic

# Create initial migration
alembic revision --autogenerate -m "Initial tables"

# Apply migrations
alembic upgrade head
```

This creates all database tables:

- users
- models
- model_photos
- campaigns
- campaign_models
- products
- scenes
- promotional_content
- assets
- asset_versions
- generation_jobs
- royalty_payments
- model_earnings

### Step 6: Start FastAPI Server

```bash
# Development mode with auto-reload
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Production mode
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

Backend API will be available at: **http://localhost:8000**

### API Documentation

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **OpenAPI JSON**: http://localhost:8000/openapi.json

## Part 3: Database Schema

### Users Table

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    company_name VARCHAR(255),
    is_active BOOLEAN DEFAULT true,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Models Table

```sql
CREATE TABLE models (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    verified BOOLEAN DEFAULT false,
    consent_date TIMESTAMP,
    attributes JSON,
    pricing_tier VARCHAR(50) DEFAULT 'basic',
    total_generations INTEGER DEFAULT 0,
    average_rating DECIMAL(3,2) DEFAULT 0.0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Campaigns Table

```sql
CREATE TABLE campaigns (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    objective VARCHAR(100) NOT NULL,
    platforms JSON NOT NULL,
    status VARCHAR(50) DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Assets Table

```sql
CREATE TABLE assets (
    id SERIAL PRIMARY KEY,
    campaign_id INTEGER NOT NULL,
    model_id INTEGER NOT NULL,
    product_id INTEGER,
    scene_id INTEGER,
    url VARCHAR(500) NOT NULL,
    thumbnail_url VARCHAR(500),
    format VARCHAR(10) NOT NULL,
    dimensions JSON NOT NULL,
    file_size INTEGER NOT NULL,
    generation_params JSON,
    metadata JSON,
    created_at TIMESTAMP DEFAULT NOW()
);
```

## Part 4: API Endpoints Reference

### Campaign Endpoints

#### Create Campaign

```bash
POST /api/campaigns
Content-Type: application/json

{
  "name": "Summer Collection 2024",
  "objective": "product_launch",
  "platforms": ["instagram", "facebook"],
  "model_ids": [1, 2, 3],
  "products": [
    {
      "name": "Blue Jeans",
      "category": "Fashion",
      "image_url": "https://..."
    }
  ],
  "scenes": [
    {
      "background": "studio_white",
      "lighting": "soft_natural",
      "pose": "standing",
      "expression": "smile"
    }
  ],
  "promotional_content": {
    "enabled": true,
    "discount_type": "percentage",
    "discount_value": 20,
    "cta_text": "Shop Now",
    "text_style": "bold_modern"
  }
}
```

#### List Campaigns

```bash
GET /api/campaigns?skip=0&limit=100
```

#### Get Campaign Details

```bash
GET /api/campaigns/1
```

### Model Endpoints

#### List Models

```bash
GET /api/models?verified=true&pricing_tier=premium&skip=0&limit=100
```

#### Get Model Details

```bash
GET /api/models/1
```

#### Search Models

```bash
GET /api/models/search/?q=Emma&attributes={"gender":"female"}
```

### Generation Endpoints

#### Start Image Generation

```bash
POST /api/generation/generate
Content-Type: application/json

{
  "campaign_id": 1
}

Response:
{
  "job_id": 123,
  "campaign_id": 1,
  "status": "pending",
  "total_images": 15,
  "completed_images": 0,
  "progress": 0.0
}
```

#### Check Generation Status

```bash
GET /api/generation/status/123

Response:
{
  "job_id": 123,
  "campaign_id": 1,
  "status": "processing",
  "total_images": 15,
  "completed_images": 7,
  "progress": 46.67
}
```

### Asset Endpoints

#### List Assets

```bash
GET /api/assets?campaign_id=1&model_id=2&skip=0&limit=100
```

#### Get Asset Statistics

```bash
GET /api/assets/campaign/1/stats

Response:
{
  "total_assets": 15,
  "total_size_bytes": 45678900,
  "total_size_mb": 43.56,
  "format_breakdown": {
    "png": 10,
    "jpg": 5
  }
}
```

### Royalty Endpoints

#### Get Model Earnings

```bash
GET /api/royalties/earnings/1

Response:
{
  "model_id": 1,
  "total_earned": 245.50,
  "pending_amount": 45.00,
  "paid_amount": 200.50,
  "total_campaigns": 8,
  "total_assets": 49
}
```

#### Get Earnings Breakdown

```bash
GET /api/royalties/earnings/1/breakdown

Response:
[
  {
    "campaign_id": 1,
    "campaign_name": "Summer Collection 2024",
    "total_amount": 75.50,
    "payment_count": 15
  }
]
```

## Part 5: FLUX.2 Integration

### Text-to-Image Generation

```python
from app.services.flux_service import flux_service

result = await flux_service.text_to_image(
    prompt="Professional commercial photography, female model, wearing blue jeans, standing pose, smile expression, studio white background, soft natural lighting, high quality, detailed, 8k resolution",
    image_size="square_hd",
    num_inference_steps=28,
    guidance_scale=3.5,
    num_images=1,
    seed=42
)

# Result contains:
# {
#   "success": true,
#   "images": [{"url": "https://...", "width": 1024, "height": 1024}],
#   "seed": 42,
#   "prompt": "...",
#   "has_nsfw_concepts": []
# }
```

### Image-to-Image Editing

```python
result = await flux_service.image_to_image(
    prompt="Enhance lighting and colors",
    image_url="https://existing-image.jpg",
    strength=0.85,  # How much to change (0.0-1.0)
    image_size="square_hd",
    seed=42
)
```

### Inpainting (Selective Editing)

```python
result = await flux_service.inpainting(
    prompt="Remove blemishes and smooth skin",
    image_url="https://original-image.jpg",
    mask_url="https://mask-image.jpg",  # White = edit, black = keep
    image_size="square_hd",
    seed=42
)
```

### Campaign Prompt Builder

```python
prompt = flux_service.build_campaign_prompt(
    model_name="Emma Johnson",
    model_attributes={
        "gender": "female",
        "ethnicity": "Caucasian",
        "ageRange": "25-35"
    },
    product_name="Blue Jeans",
    product_category="Fashion",
    scene_background="studio_white",
    scene_lighting="soft_natural",
    scene_pose="standing",
    scene_expression="smile"
)

# Returns optimized prompt:
# "Professional commercial photography, female model, Caucasian, 25-35,
#  wearing Blue Jeans Fashion, standing pose, smile expression,
#  studio_white background, soft_natural lighting, high quality,
#  detailed, 8k resolution, professional advertising photo"
```

## Part 6: Testing the Application

### Manual Testing Flow

1. **Start Frontend**:

   ```bash
   npm run dev
   ```

   Visit http://localhost:5173

2. **Start Backend**:

   ```bash
   cd backend
   source venv/bin/activate
   uvicorn app.main:app --reload
   ```

   Visit http://localhost:8000/docs

3. **Test Campaign Creation**:

   - Navigate to `/campaign/new`
   - Complete all 7 steps
   - Check campaign appears in dashboard

4. **Test API Directly**:
   - Open http://localhost:8000/docs
   - Try POST /api/campaigns
   - Try GET /api/models
   - Try POST /api/generation/generate

### Database Testing

```bash
# Connect to PostgreSQL
psql -U postgres -d fashionai

# Check tables
\dt

# View campaigns
SELECT * FROM campaigns;

# View models
SELECT * FROM models;

# Check assets
SELECT campaign_id, COUNT(*) as asset_count
FROM assets
GROUP BY campaign_id;
```

## Part 7: Troubleshooting

### Frontend Issues

**Port 5173 already in use:**

```bash
# Kill process on port
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

**Tailwind classes not working:**

```bash
# Reinstall Tailwind CSS v3
npm uninstall tailwindcss postcss autoprefixer
npm install -D tailwindcss@3.4.16 postcss@8.4.49 autoprefixer@10.4.20
```

### Backend Issues

**Database connection failed:**

```bash
# Check PostgreSQL is running
pg_isready

# Test connection
psql -U postgres -d fashionai

# If database doesn't exist
createdb fashionai
```

**Module not found errors:**

```bash
# Ensure virtual environment is activated
source venv/bin/activate

# Reinstall dependencies
pip install -r requirements.txt
```

**Alembic migration errors:**

```bash
# Reset migrations
alembic downgrade base
alembic upgrade head

# Or drop and recreate database
dropdb fashionai
createdb fashionai
alembic upgrade head
```

### FLUX.2 API Issues

**Invalid API key:**

- Check FAL_API_KEY in `.env`
- Get new key from https://fal.ai

**Rate limiting:**

- fal.ai has rate limits
- Implement queuing for bulk generations
- Consider caching results

## Part 8: Production Deployment

### Frontend Deployment (Vercel/Netlify)

```bash
# Build production bundle
npm run build

# Test production build locally
npm run preview

# Deploy to Vercel
vercel deploy

# Deploy to Netlify
netlify deploy --prod
```

### Backend Deployment (Railway/Heroku)

```bash
# Add Procfile
echo "web: uvicorn app.main:app --host 0.0.0.0 --port \$PORT" > Procfile

# Deploy to Railway
railway up

# Deploy to Heroku
heroku create fashion-ai-api
git push heroku main
```

### Database Hosting

- **Heroku Postgres**: Managed PostgreSQL
- **Railway**: PostgreSQL included
- **Supabase**: PostgreSQL with API
- **AWS RDS**: Production-grade PostgreSQL

## Part 9: Next Steps

### Immediate Tasks

- [ ] Add authentication (JWT tokens)
- [ ] Implement actual FLUX.2 generation in backend
- [ ] Connect text overlay editor to save functionality
- [ ] Implement selective retouching with canvas
- [ ] Add file upload to S3

### Future Enhancements

- [ ] Video generation support
- [ ] Advanced analytics dashboard
- [ ] Bulk export tools
- [ ] Social media scheduling
- [ ] Mobile app
- [ ] Multi-language support

## Support & Resources

- **API Documentation**: http://localhost:8000/docs
- **fal.ai Docs**: https://fal.ai/docs
- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **React Docs**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/

## Summary

✅ Frontend: React + Vite + TypeScript + Tailwind  
✅ Backend: FastAPI + PostgreSQL + SQLAlchemy  
✅ AI: FLUX.2 via fal.ai  
✅ State: Zustand stores with persistence  
✅ Database: 13 tables with relationships  
✅ API: 30+ endpoints across 5 routers  
✅ Features: Campaign builder, text editor, retouching UI

**You're ready to start developing!** 🚀
