// Core entity types
export interface Model {
  id: string;
  name: string;
  email: string;
  verified: boolean;
  consentDate: Date;
  attributes: ModelAttributes;
  pricingTier: "basic" | "premium" | "elite";
  totalGenerations: number;
  averageRating: number;
  portfolioImages: string[];
  createdAt: Date;
}

export interface ModelAttributes {
  age?: number;
  gender?: string;
  ethnicity?: string;
  hairColor?: string;
  eyeColor?: string;
  height?: string;
  bodyType?: string;
  style?: string[];
}

export interface Campaign {
  id: string;
  brandId: string;
  name: string;
  objective: string;
  status: "draft" | "generating" | "ready" | "published";
  platforms: Platform[];
  settings?: CampaignSettings;
  createdAt: Date;
  updatedAt: Date;
}

export type Platform =
  | "instagram"
  | "facebook"
  | "google_ads"
  | "tiktok"
  | "pinterest";

export interface CampaignSettings {
  selectedModels: string[]; // model IDs
  products: Product[];
  scenes: Scene[];
  promotionalContent?: PromoContent;
  generationParams: GenerationParams;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  colors: string[]; // HEX values
  images: string[];
  description?: string;
}

export interface Scene {
  id: string;
  name: string;
  type: "preset" | "custom";
  background: string; // URL or preset name
  lighting: LightingPreset;
  pose: PosePreset;
  expression: ExpressionPreset;
  environment?: string;
}

export type LightingPreset =
  | "golden_hour"
  | "studio_soft"
  | "dramatic"
  | "natural"
  | "neon"
  | "sunset";

export type PosePreset =
  | "standing"
  | "walking"
  | "sitting"
  | "product_focus"
  | "action"
  | "casual";

export type ExpressionPreset =
  | "smiling"
  | "serious"
  | "laughing"
  | "confident"
  | "neutral"
  | "surprised";

export interface PromoContent {
  enabled: boolean;
  discountType: "percentage" | "fixed" | "bogo" | "limited_time";
  discountValue?: number;
  expiryDate?: Date;
  ctaText: string;
  textStyle: TextStylePreset;
}

export type TextStylePreset =
  | "bold_banner"
  | "subtle_badge"
  | "3d_text"
  | "minimalist"
  | "neon_glow"
  | "handwritten";

export interface GenerationParams {
  aspectRatios: AspectRatio[];
  imagesPerModel: number;
  totalImages: number;
  qualityLevel: "standard" | "high" | "ultra";
  variations: number;
}

export type AspectRatio = "1:1" | "4:5" | "9:16" | "16:9" | "4:3";

export interface Asset {
  id: string;
  campaignId: string;
  modelId: string;
  imageUrl: string;
  thumbnailUrl: string;
  aspectRatio: AspectRatio;
  metadata: AssetMetadata;
  version: number;
  parentAssetId?: string;
  tags: string[];
  createdAt: Date;
}

export interface AssetMetadata {
  prompt: string;
  settings: Record<string, any>;
  modelName: string;
  productNames: string[];
  scene?: string;
  hasPromoText: boolean;
  dimensions: {
    width: number;
    height: number;
  };
}

export interface AssetEdit {
  id: string;
  assetId: string;
  editType: "retouch" | "text_overlay" | "variant";
  editPrompt?: string;
  editParams: Record<string, any>;
  version: number;
  createdAt: Date;
}

export interface GenerationLog {
  id: string;
  campaignId: string;
  modelId: string;
  assetId: string;
  generationType: "initial" | "retouch" | "variant";
  cost: number;
  status: "pending" | "processing" | "completed" | "failed";
  createdAt: Date;
}

export interface Royalty {
  id: string;
  modelId: string;
  period: string; // 'YYYY-MM'
  totalGenerations: number;
  totalEarnings: number;
  paid: boolean;
  paidAt?: Date;
}

export interface RoyaltyBreakdown {
  brandName: string;
  generations: number;
  earnings: number;
}

// UI State types
export interface TextOverlay {
  id: string;
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize: number;
  fontFamily: string;
  color: string;
  backgroundColor?: string;
  rotation: number;
  zIndex: number;
  shadow?: TextShadow;
  outline?: TextOutline;
}

export interface TextShadow {
  offsetX: number;
  offsetY: number;
  blur: number;
  color: string;
}

export interface TextOutline {
  width: number;
  color: string;
}

export interface FilterOptions {
  gender?: string[];
  ethnicity?: string[];
  pricingTier?: string[];
  style?: string[];
  minRating?: number;
  verified?: boolean;
}

export interface ExportOptions {
  format: "jpg" | "png" | "webp";
  quality: "web" | "print" | "original";
  selectedAssets: string[];
  organizationMethod: "platform" | "model" | "date";
  includeMetadata: boolean;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface GenerationRequest {
  campaignId: string;
  modelIds: string[];
  products: Product[];
  scenes: Scene[];
  promotionalContent?: PromoContent;
  generationParams: GenerationParams;
}

export interface GenerationResponse {
  jobId: string;
  status: "queued" | "processing" | "completed" | "failed";
  progress: number;
  assets: Asset[];
  estimatedCost: number;
}

export interface RetouchRequest {
  assetIds: string[];
  editPrompt: string;
  maskArea?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  strength?: number;
}

export interface RetouchResponse {
  editedAssets: Asset[];
  versions: AssetEdit[];
}

// Form types for campaign builder
export interface CampaignSetupForm {
  name: string;
  objective: string;
  platforms: Platform[];
  targetAudience?: string;
}

export interface ModelSelectionForm {
  selectedModelIds: string[];
  minModels: number;
  maxModels: number;
}

export interface ProductUploadForm {
  products: Product[];
  brandAssets: {
    logos: string[];
    fonts: string[];
    brandColors: string[];
  };
  moodBoard: string[];
}

export interface SceneBuilderForm {
  scenes: Scene[];
  customBackgrounds: string[];
}

export interface PromotionalContentForm extends PromoContent {}

export interface CampaignCompositionForm {
  layout: "hero_details" | "lifestyle_series" | "product_grid" | "custom";
  canvasData: Record<string, any>;
  templates: string[];
}

// Store types
export interface CampaignStore {
  currentCampaign: Campaign | null;
  campaigns: Campaign[];
  selectedModels: Model[];
  products: Product[];
  scenes: Scene[];
  promotionalContent: PromoContent | null;
  generatedAssets: Asset[];
  currentStep: number;

  // Actions
  setCurrentCampaign: (campaign: Campaign | null) => void;
  setCampaigns: (campaigns: Campaign[]) => void;
  addCampaign: (campaign: Campaign) => void;
  updateCampaign: (id: string, updates: Partial<Campaign>) => void;
  deleteCampaign: (id: string) => void;

  addModel: (model: Model) => void;
  removeModel: (modelId: string) => void;
  setSelectedModels: (models: Model[]) => void;

  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;

  addScene: (scene: Scene) => void;
  removeScene: (sceneId: string) => void;
  updateScene: (id: string, updates: Partial<Scene>) => void;

  setPromotionalContent: (content: PromoContent | null) => void;

  addGeneratedAssets: (assets: Asset[]) => void;
  updateAsset: (id: string, updates: Partial<Asset>) => void;
  deleteAsset: (id: string) => void;

  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  previousStep: () => void;

  resetCampaign: () => void;
}

export interface UIStore {
  sidebarOpen: boolean;
  selectedAssets: string[];
  retouchModalOpen: boolean;
  textEditorOpen: boolean;
  exportModalOpen: boolean;

  toggleSidebar: () => void;
  toggleAssetSelection: (assetId: string) => void;
  selectMultipleAssets: (assetIds: string[]) => void;
  clearSelection: () => void;

  setRetouchModalOpen: (open: boolean) => void;
  setTextEditorOpen: (open: boolean) => void;
  setExportModalOpen: (open: boolean) => void;
}
