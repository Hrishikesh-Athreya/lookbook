import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Campaign,
  CampaignTier,
  CampaignTierOption,
  Model,
  Product,
  PromotionalPoster,
  Asset,
} from "../types/campaignTiers";

interface CampaignState {
  // Current campaign being built
  currentCampaign: Partial<Campaign> | null;

  // All campaigns
  campaigns: Campaign[];

  // Campaign creation flow
  selectedTier: CampaignTierOption | null;
  selectedModels: Model[];
  uploadedProducts: Product[];
  promotionalPosters: PromotionalPoster[];

  // Actions
  startNewCampaign: (tier: CampaignTierOption, name: string) => void;
  selectModels: (models: Model[]) => void;
  addModel: (model: Model) => void;
  removeModel: (modelId: string) => void;
  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
  updatePromotionalPoster: (index: number, poster: PromotionalPoster) => void;
  addPromotionalPoster: (poster: PromotionalPoster) => void;

  // Campaign management
  saveCampaign: () => void;
  updateCampaignStatus: (status: Campaign["status"]) => void;
  addGeneratedAssets: (assets: Asset[]) => void;
  updateAsset: (assetId: string, updates: Partial<Asset>) => void;
  getCampaignById: (id: string) => Campaign | undefined;
  deleteCampaign: (id: string) => void;

  // Reset
  resetCurrentCampaign: () => void;
}

export const useCampaignStore = create<CampaignState>()(
  persist(
    (set, get) => ({
      currentCampaign: null,
      campaigns: [],
      selectedTier: null,
      selectedModels: [],
      uploadedProducts: [],
      promotionalPosters: [],

      startNewCampaign: (tier, name) => {
        const newCampaign: Partial<Campaign> = {
          id: `campaign-${Date.now()}`,
          userId: "user-1", // Replace with actual user ID
          tier: tier.id,
          tierOption: tier,
          name,
          status: "model_selection",
          selectedModels: [],
          products: [],
          promotionalPosters: [],
          generatedAssets: [],
          totalCost: tier.pricing.basePrice,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set({
          currentCampaign: newCampaign,
          selectedTier: tier,
          selectedModels: [],
          uploadedProducts: [],
          promotionalPosters:
            tier.id === "promotional"
              ? [
                  { id: "poster-1", message: "", assets: [], description: "" },
                  { id: "poster-2", message: "", assets: [], description: "" },
                ]
              : [],
        });
      },

      selectModels: (models) => {
        const { selectedTier, currentCampaign } = get();
        if (!selectedTier || !currentCampaign) return;

        const maxModels = selectedTier.deliverables.models;
        const selectedModels = models.slice(0, maxModels);

        const additionalCost = selectedModels.reduce(
          (sum, model) => sum + model.pricing.pricePerImage,
          0
        );

        set({
          selectedModels,
          currentCampaign: {
            ...currentCampaign,
            selectedModels,
            totalCost: selectedTier.pricing.basePrice + additionalCost,
            updatedAt: new Date().toISOString(),
          },
        });
      },

      addModel: (model) => {
        const { selectedModels, selectedTier } = get();
        if (!selectedTier) return;

        const maxModels = selectedTier.deliverables.models;
        if (selectedModels.length >= maxModels) return;

        get().selectModels([...selectedModels, model]);
      },

      removeModel: (modelId) => {
        const { selectedModels } = get();
        get().selectModels(selectedModels.filter((m) => m.id !== modelId));
      },

      addProduct: (product) => {
        const { uploadedProducts, currentCampaign, selectedTier } = get();
        if (!selectedTier || !currentCampaign) return;

        const maxProducts = selectedTier.deliverables.products;
        if (uploadedProducts.length >= maxProducts) return;

        const newProducts = [...uploadedProducts, product];

        set({
          uploadedProducts: newProducts,
          currentCampaign: {
            ...currentCampaign,
            products: newProducts,
            updatedAt: new Date().toISOString(),
          },
        });
      },

      removeProduct: (productId) => {
        const { uploadedProducts, currentCampaign } = get();
        const newProducts = uploadedProducts.filter((p) => p.id !== productId);

        set({
          uploadedProducts: newProducts,
          currentCampaign: currentCampaign
            ? {
                ...currentCampaign,
                products: newProducts,
                updatedAt: new Date().toISOString(),
              }
            : null,
        });
      },

      updatePromotionalPoster: (index, poster) => {
        const { promotionalPosters, currentCampaign } = get();
        const newPosters = [...promotionalPosters];
        newPosters[index] = poster;

        set({
          promotionalPosters: newPosters,
          currentCampaign: currentCampaign
            ? {
                ...currentCampaign,
                promotionalPosters: newPosters,
                updatedAt: new Date().toISOString(),
              }
            : null,
        });
      },

      addPromotionalPoster: (poster) => {
        const { promotionalPosters, currentCampaign } = get();
        const newPosters = [...promotionalPosters, poster];

        set({
          promotionalPosters: newPosters,
          currentCampaign: currentCampaign
            ? {
                ...currentCampaign,
                promotionalPosters: newPosters,
                updatedAt: new Date().toISOString(),
              }
            : null,
        });
      },

      saveCampaign: () => {
        const { currentCampaign, campaigns } = get();
        if (!currentCampaign || !currentCampaign.id) return;

        const existingIndex = campaigns.findIndex(
          (c) => c.id === currentCampaign.id
        );
        const completeCampaign = currentCampaign as Campaign;

        if (existingIndex >= 0) {
          const newCampaigns = [...campaigns];
          newCampaigns[existingIndex] = completeCampaign;
          set({ campaigns: newCampaigns });
        } else {
          // Only keep the current campaign, reset all others
          set({ campaigns: [completeCampaign] });
        }
      },

      updateCampaignStatus: (status) => {
        const { currentCampaign } = get();
        if (!currentCampaign) return;

        set({
          currentCampaign: {
            ...currentCampaign,
            status,
            updatedAt: new Date().toISOString(),
          },
        });
      },

      addGeneratedAssets: (assets) => {
        const { currentCampaign } = get();
        if (!currentCampaign) return;

        set({
          currentCampaign: {
            ...currentCampaign,
            generatedAssets: [
              ...(currentCampaign.generatedAssets || []),
              ...assets,
            ],
            updatedAt: new Date().toISOString(),
          },
        });
      },

      updateAsset: (assetId, updates) => {
        const { currentCampaign, campaigns } = get();
        if (!currentCampaign) return;

        const updatedAssets =
          currentCampaign.generatedAssets?.map((asset) =>
            asset.id === assetId
              ? { ...asset, ...updates, updatedAt: new Date().toISOString() }
              : asset
          ) || [];

        const updatedCampaign = {
          ...currentCampaign,
          generatedAssets: updatedAssets,
          updatedAt: new Date().toISOString(),
        };

        // Update current campaign
        set({ currentCampaign: updatedCampaign });

        // Also update in campaigns array if saved
        const campaignIndex = campaigns.findIndex(
          (c) => c.id === currentCampaign.id
        );
        if (campaignIndex >= 0) {
          const newCampaigns = [...campaigns];
          newCampaigns[campaignIndex] = updatedCampaign as Campaign;
          set({ campaigns: newCampaigns });
        }
      },

      getCampaignById: (id) => {
        return get().campaigns.find((c) => c.id === id);
      },

      deleteCampaign: (id) => {
        set({
          campaigns: get().campaigns.filter((c) => c.id !== id),
        });
      },

      resetCurrentCampaign: () => {
        set({
          currentCampaign: null,
          selectedTier: null,
          selectedModels: [],
          uploadedProducts: [],
          promotionalPosters: [],
        });
      },
    }),
    {
      name: "campaign-storage",
    }
  )
);
