// Campaign Tier Types
export type CampaignTier = "promotional" | "website" | "catalogue";

export interface CampaignTierOption {
  id: CampaignTier;
  name: string;
  description: string;
  deliverables: {
    promotionalPosters: number;
    productPosters: number;
    websiteImages: number;
    models: number;
    products: number;
    imagesPerProduct: number;
  };
  pricing: {
    basePrice: number;
    pricePerModel: number;
    pricePerImage: number;
  };
  features: string[];
}

export const CAMPAIGN_TIERS: CampaignTierOption[] = [
  {
    id: "promotional",
    name: "LookBook",
    description: "Perfect for product launches and special promotions",
    deliverables: {
      promotionalPosters: 2,
      productPosters: 2,
      websiteImages: 0,
      models: 1,
      products: 1,
      imagesPerProduct: 3,
    },
    pricing: {
      basePrice: 149,
      pricePerModel: 0,
      pricePerImage: 50,
    },
    features: [
      "2 promotional posters with custom messaging",
      "2 product ads",
      "High-resolution exports",
      "Commercial usage rights",
    ],
  },
  {
    id: "website",
    name: "Digital Presence",
    description: "Complete website product photography suite",
    deliverables: {
      promotionalPosters: 0,
      productPosters: 0,
      websiteImages: 5,
      models: 1,
      products: 1,
      imagesPerProduct: 5,
    },
    pricing: {
      basePrice: 249,
      pricePerModel: 0,
      pricePerImage: 50,
    },
    features: [
      "5 product images for website",
      "Multiple angles and contexts",
      "Lifestyle and studio shots",
      "Web-optimized formats",
      "Unlimited revisions",
    ],
  },
  {
    id: "catalogue",
    name: "Professional Catalogue",
    description: "Full-scale product catalogue with multiple models",
    deliverables: {
      promotionalPosters: 0,
      productPosters: 0,
      websiteImages: 0,
      models: 3,
      products: 5,
      imagesPerProduct: 10,
    },
    pricing: {
      basePrice: 899,
      pricePerModel: 150,
      pricePerImage: 18,
    },
    features: [
      "3 diverse models",
      "5 products featured",
      "10 images per product (50 total)",
      "Complete catalogue package",
      "Priority generation",
      "Dedicated support",
    ],
  },
];

// Promotional Poster Types
export interface PromotionalPoster {
  id: string;
  message: string;
  assets: PromotionalAsset[];
  description: string;
  style?: string;
}

export interface PromotionalAsset {
  id: string;
  type: "logo" | "badge" | "decoration" | "background";
  url: string;
  name: string;
  position?: {
    x: number;
    y: number;
  };
}

// Updated Campaign Type
export interface Campaign {
  id: string;
  userId: string;
  tier: CampaignTier;
  tierOption: CampaignTierOption;
  name: string;
  status:
    | "setup"
    | "model_selection"
    | "product_upload"
    | "poster_design"
    | "generating"
    | "completed"
    | "draft";
  selectedModels: Model[];
  products: Product[];
  promotionalPosters?: PromotionalPoster[];
  generatedAssets: Asset[];
  totalCost: number;
  createdAt: string;
  updatedAt: string;
}

// Keep existing Model type
export interface Model {
  id: string;
  name: string;
  photos: string[];
  attributes: {
    gender: string;
    ethnicity: string;
    ageRange: string;
    height: string;
    build: string;
    bust?: string;
    waist?: string;
    hips?: string;
    hair?: string;
    eyes?: string;
  };
  verified: boolean;
  pricing: {
    tier: "basic" | "premium" | "elite";
    pricePerImage: number;
  };
  totalGenerations: number;
  rating: number;
  imageUrl?: string; // For compatibility with modal
  location?: string;
  bio?: string;
  experience?: number;
  rate?: number; // For compatibility with modal
  totalShoots?: number;
  popular?: boolean;
  tier?: "basic" | "premium" | "elite";
  gender?: string;
  ethnicity?: string;
}

// Keep existing Product type
export interface Product {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  images: string[]; // Multiple images per product
  description?: string;
}

// Keep existing Asset type
export interface Asset {
  id: string;
  campaignId: string;
  modelId: string;
  productId: string;
  url: string;
  thumbnailUrl: string;
  type:
    | "promotional_poster"
    | "product_poster"
    | "website_image"
    | "catalogue_image";
  metadata: {
    width: number;
    height: number;
    format: string;
    size: number;
  };
  generationParams?: any;
  createdAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface GenerationJob {
  id: string;
  campaignId: string;
  status: "pending" | "processing" | "completed" | "failed";
  progress: number;
  totalImages: number;
  completedImages: number;
  currentStep?: string;
  estimatedTimeRemaining?: number;
  error?: string;
}
