import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Campaign,
  Model,
  Product,
  Scene,
  PromoContent,
  Asset,
  CampaignStore,
} from "../types";

export const useCampaignStore = create<CampaignStore>()(
  persist(
    (set, get) => ({
      currentCampaign: null,
      campaigns: [],
      selectedModels: [],
      products: [],
      scenes: [],
      promotionalContent: null,
      generatedAssets: [],
      currentStep: 0,

      // Campaign management
      setCurrentCampaign: (campaign) => set({ currentCampaign: campaign }),

      setCampaigns: (campaigns) => set({ campaigns }),

      addCampaign: (campaign) =>
        set((state) => ({
          campaigns: [...state.campaigns, campaign],
          currentCampaign: campaign,
        })),

      updateCampaign: (id, updates) =>
        set((state) => {
          const campaigns = state.campaigns.map((c) =>
            c.id === id ? { ...c, ...updates, updatedAt: new Date() } : c
          );
          const currentCampaign =
            state.currentCampaign?.id === id
              ? { ...state.currentCampaign, ...updates, updatedAt: new Date() }
              : state.currentCampaign;
          return { campaigns, currentCampaign };
        }),

      deleteCampaign: (id) =>
        set((state) => ({
          campaigns: state.campaigns.filter((c) => c.id !== id),
          currentCampaign:
            state.currentCampaign?.id === id ? null : state.currentCampaign,
        })),

      // Model management
      addModel: (model) =>
        set((state) => {
          if (state.selectedModels.find((m) => m.id === model.id)) {
            return state;
          }
          return {
            selectedModels: [...state.selectedModels, model],
          };
        }),

      removeModel: (modelId) =>
        set((state) => ({
          selectedModels: state.selectedModels.filter((m) => m.id !== modelId),
        })),

      setSelectedModels: (models) => set({ selectedModels: models }),

      // Product management
      addProduct: (product) =>
        set((state) => ({
          products: [...state.products, product],
        })),

      removeProduct: (productId) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== productId),
        })),

      updateProduct: (id, updates) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })),

      // Scene management
      addScene: (scene) =>
        set((state) => ({
          scenes: [...state.scenes, scene],
        })),

      removeScene: (sceneId) =>
        set((state) => ({
          scenes: state.scenes.filter((s) => s.id !== sceneId),
        })),

      updateScene: (id, updates) =>
        set((state) => ({
          scenes: state.scenes.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          ),
        })),

      // Promotional content
      setPromotionalContent: (content) => set({ promotionalContent: content }),

      // Asset management
      addGeneratedAssets: (assets) =>
        set((state) => ({
          generatedAssets: [...state.generatedAssets, ...assets],
        })),

      updateAsset: (id, updates) =>
        set((state) => ({
          generatedAssets: state.generatedAssets.map((a) =>
            a.id === id ? { ...a, ...updates } : a
          ),
        })),

      deleteAsset: (id) =>
        set((state) => ({
          generatedAssets: state.generatedAssets.filter((a) => a.id !== id),
        })),

      // Step navigation
      setCurrentStep: (step) => set({ currentStep: step }),

      nextStep: () =>
        set((state) => ({
          currentStep: Math.min(state.currentStep + 1, 6),
        })),

      previousStep: () =>
        set((state) => ({
          currentStep: Math.max(state.currentStep - 1, 0),
        })),

      // Reset campaign
      resetCampaign: () =>
        set({
          currentCampaign: null,
          selectedModels: [],
          products: [],
          scenes: [],
          promotionalContent: null,
          generatedAssets: [],
          currentStep: 0,
        }),
    }),
    {
      name: "campaign-storage",
      partialize: (state) => ({
        campaigns: state.campaigns,
        currentCampaign: state.currentCampaign,
      }),
    }
  )
);
