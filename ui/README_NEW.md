# Lookbook - AI-Powered Supermodel Campaign Platform

> **Launch your next ad campaign with a supermodel. No shoots, no six-figure deals, no waiting.**

## 🌟 Overview

**The Problem:**

Celebrity faces sell. Period. (+59% increase in purchase intent, +4% boost in conversions) But at six figures per endorsement and weeks of production hell, most brands are locked out of the star power that actually moves product.

**The Solution:**

Lookbook changes that. Real models license their likenesses for a fee on our AI platform. Brands pick a face, upload their product, and generate polished ad campaigns in minutes.

**Hire a supermodel for your next campaign today!**

## 🎯 Campaign Tiers

### 1. Launch Boost - $149

Perfect for product launches and special promotions

- **2 Promotional Posters** with custom messaging
- **1 Product Showcase Poster**
- **1 Model** selection
- High-resolution exports
- Commercial usage rights

### 2. Digital Presence - $249

Complete website product photography suite

- **5 Website Images** for product pages
- Multiple angles and contexts
- **1 Model** selection
- Web-optimized formats
- Unlimited revisions

### 3. Professional Catalogue - $899

Full-scale product catalogue with multiple models

- **3 Diverse Models**
- **5 Products** featured
- **10 Images per Product** (50 total)
- Complete catalogue package
- Priority generation
- Dedicated support

## 🚀 Quick Start

### Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173`

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start server
uvicorn app.main:app --reload
```

Visit API docs at `http://localhost:8000/docs`

## 📋 Campaign Creation Flow

### Step 1: Choose Your Tier

Select the package that fits your marketing needs:

- **Launch Boost** for promotions
- **Digital Presence** for websites
- **Professional Catalogue** for comprehensive campaigns

### Step 2: Select Models

Browse our marketplace of verified AI supermodels:

- View portfolios and pricing
- Filter by style and attributes
- Select up to the tier limit
- See real-time cost calculation

### Step 3: Upload Products

Add your products with clear images:

- Upload product photos
- Add product names and categories
- Support for multiple products (tier dependent)

### Step 4: Design Promotional Posters

_(Only for Launch Boost tier)_

- Input promotional messages for each poster
- Describe desired visual style and mood
- Upload optional assets (logos, badges)
- See live preview

### Step 5: Generate & Download

- AI generates all images using FLUX.2
- Real-time progress tracking
- Download individual or bulk images
- High-resolution exports ready for use

## 🏗️ Project Structure

```
src/
├── pages/
│   ├── TierSelectionPage.tsx       # Choose campaign package
│   ├── ModelSelectionPageNew.tsx   # Select models
│   ├── ProductUploadPageNew.tsx    # Upload products
│   ├── PosterDesignPage.tsx        # Design promotional posters
│   └── GeneratingPage.tsx          # Generation & results
├── store/
│   └── newCampaignStore.ts         # Campaign state management
└── types/
    └── campaignTiers.ts            # Type definitions

backend/
├── app/
│   ├── routers/
│   │   ├── uploads.py              # File upload handling
│   │   ├── generation.py           # AI generation
│   │   └── ...
│   ├── services/
│   │   └── flux_service.py         # FLUX.2 integration
│   └── config.py                    # SQLite + local storage
└── uploads/                         # Local file storage
    ├── products/
    ├── assets/
    └── models/
```

## 🛠️ Tech Stack

### Frontend

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS 3.4** for styling
- **Zustand** for state management
- **Framer Motion** for animations
- **React Router** for navigation

### Backend

- **FastAPI** - High-performance Python API
- **SQLite** - Local database (no PostgreSQL needed)
- **Local File Storage** - No cloud dependencies
- **FLUX.2 via fal.ai** - AI image generation (only external API)

## 🔑 Environment Setup

### Frontend `.env`

```env
VITE_API_BASE_URL=http://localhost:8000
```

### Backend `.env`

```env
# Database - SQLite (local file)
DATABASE_URL=sqlite:///./fashionai.db

# fal.ai API Key for image generation
FAL_API_KEY=your_fal_api_key_here

# Local storage directories (auto-created)
UPLOAD_DIR=./uploads
ASSETS_DIR=./uploads/assets
PRODUCTS_DIR=./uploads/products
MODELS_DIR=./uploads/models

# CORS
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

## 💾 Database & Storage

### SQLite Database

- All data stored locally in `fashionai.db`
- No PostgreSQL installation required
- Easy backup and portability
- Perfect for development and small deployments

### Local File Storage

- Product images → `./uploads/products/`
- Promotional assets → `./uploads/assets/`
- Model photos → `./uploads/models/`
- Generated images saved locally

### Only External API

- **fal.ai FLUX.2** - For AI image generation only
- Get API key at https://fal.ai

## 📊 Features

✅ **Tier-based Pricing** - Three clear packages
✅ **Model Marketplace** - Browse and hire verified models
✅ **Product Upload** - Local file storage
✅ **Promotional Design** - Custom poster messaging
✅ **AI Generation** - FLUX.2 powered images
✅ **Real-time Progress** - Live generation updates
✅ **Bulk Download** - Export all assets
✅ **Cost Calculator** - Transparent pricing

## 🚦 Getting Started

1. **Get fal.ai API Key**

   - Visit https://fal.ai
   - Sign up and get your API key
   - Add to `backend/.env`

2. **Install Dependencies**

   ```bash
   # Frontend
   npm install

   # Backend
   cd backend
   pip install -r requirements.txt
   ```

3. **Start Servers**

   ```bash
   # Terminal 1: Frontend
   npm run dev

   # Terminal 2: Backend
   cd backend
   source venv/bin/activate
   uvicorn app.main:app --reload
   ```

4. **Create Your First Campaign**
   - Open http://localhost:5173
   - Click "Create Campaign"
   - Choose a tier
   - Select models
   - Upload products
   - Generate!

## 📱 API Endpoints

### File Uploads

- `POST /api/uploads/product` - Upload product image
- `POST /api/uploads/asset` - Upload promotional asset
- `GET /api/uploads/products/{filename}` - Serve product image

### Campaigns

- `POST /api/campaigns` - Create new campaign
- `GET /api/campaigns` - List all campaigns
- `GET /api/campaigns/{id}` - Get campaign details

### Generation

- `POST /api/generation/generate` - Start image generation
- `GET /api/generation/status/{job_id}` - Check generation status

## 🎨 Model Pricing

- **Basic** - $50 per image
- **Premium** - $75 per image
- **Elite** - $100 per image

All models are verified and receive fair compensation.

## 📄 License

MIT License

---

**Built with ❤️ for ethical AI and fair model compensation**

Get started today: `npm run dev`
