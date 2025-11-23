# ModelAI - AI-Powered Product Photography Platform

> **Ethical AI-powered model marketplace where brands create product campaigns and models receive fair royalties**

## 🌟 Overview

ModelAI is a revolutionary platform that enables brands to create photorealistic product photography campaigns using AI-generated images with real, consenting models who receive royalty payments for every use. Built with FLUX.2 for cross-image consistency and professional quality.

### Key Features

- 🎨 **7-Step Campaign Builder** - Intuitive wizard for complete campaign creation
- 👥 **Consent-Based Model Marketplace** - Browse verified AI models with transparent pricing
- ✨ **FLUX.2 AI Generation** - Photorealistic images with cross-image consistency
- 🖌️ **Selective Retouching** - Edit specific parts of generated images with AI
- 📝 **Text Overlay Editor** - Add promotional content with multiple style presets
- 💰 **Model Royalty System** - Automated tracking and fair compensation
- 📦 **Asset Management** - Organized export and version control
- 🎯 **Multi-Platform Optimization** - Auto-generate for Instagram, Facebook, Google Ads, etc.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.10+ (optional, for backend)
- PostgreSQL 14+ (optional, for backend)
- FAL.AI API key (https://fal.ai)

### Installation

**Frontend Setup**

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env and add your VITE_FAL_API_KEY

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
├── features/           # Feature modules (campaigns, models, assets, royalties)
├── pages/             # Route pages
├── services/          # API services
├── store/            # Zustand state management
├── types/            # TypeScript definitions
└── utils/            # Utility functions

backend/              # FastAPI backend (optional)
└── app/
    ├── models/      # Database models
    ├── routers/     # API endpoints
    └── services/    # Business logic
```

## 🎯 Campaign Builder Flow

1. **Campaign Setup** - Define name, objectives, target platforms
2. **Model Selection** - Choose 2-5 verified AI models
3. **Product Upload** - Add products and brand assets
4. **Scene Builder** - Configure backgrounds, lighting, poses, expressions
5. **Promotional Content** - Optional discounts and CTAs
6. **Campaign Composition** - Arrange scenes and layouts
7. **Generate & Review** - AI generates images, review and export

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite + TypeScript
- Tailwind CSS + Styled Components
- Framer Motion
- Zustand (state management)
- React Router

### Backend (Optional)
- FastAPI + PostgreSQL
- fal.ai FLUX.2 API
- AWS S3 for storage

## 📖 Features

- ✅ Complete 7-step campaign builder
- ✅ Model marketplace with filtering
- ✅ Product and asset management
- ✅ Scene builder with presets
- ✅ Promotional content editor
- ✅ Campaign dashboard
- ✅ Royalty dashboard UI
- 🚧 FLUX.2 API integration
- 🚧 Image retouching
- 🚧 Text overlay editor
- 🚧 Asset export

## 🔑 Environment Variables

Create `.env` file:

```bash
VITE_API_BASE_URL=http://localhost:8000
VITE_FAL_API_KEY=your_fal_api_key_here
```

## 📄 License

MIT License

---

**Built with ❤️ for ethical AI and fair model compensation**
