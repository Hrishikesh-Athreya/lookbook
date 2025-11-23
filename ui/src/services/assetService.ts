import apiClient from "./apiClient";
import type { Asset, AssetEdit, ExportOptions, ApiResponse } from "../types";

export const assetService = {
  // Get asset by ID
  async getAsset(id: string): Promise<Asset> {
    const response = await apiClient.get<ApiResponse<Asset>>(
      `/api/assets/${id}`
    );
    if (!response.data.data) throw new Error("Asset not found");
    return response.data.data;
  },

  // Update asset metadata
  async updateAsset(id: string, updates: Partial<Asset>): Promise<Asset> {
    const response = await apiClient.put<ApiResponse<Asset>>(
      `/api/assets/${id}`,
      updates
    );
    if (!response.data.data) throw new Error("Failed to update asset");
    return response.data.data;
  },

  // Delete asset
  async deleteAsset(id: string): Promise<void> {
    await apiClient.delete(`/api/assets/${id}`);
  },

  // Get asset versions
  async getAssetVersions(id: string): Promise<AssetEdit[]> {
    const response = await apiClient.get<ApiResponse<AssetEdit[]>>(
      `/api/assets/${id}/versions`
    );
    return response.data.data || [];
  },

  // Add text overlay to asset
  async addTextOverlay(
    id: string,
    overlayData: Record<string, any>
  ): Promise<Asset> {
    const response = await apiClient.post<ApiResponse<Asset>>(
      `/api/assets/${id}/text-overlay`,
      overlayData
    );
    if (!response.data.data) throw new Error("Failed to add text overlay");
    return response.data.data;
  },

  // Bulk export assets
  async exportAssets(options: ExportOptions): Promise<Blob> {
    const response = await apiClient.post("/api/assets/export", options, {
      responseType: "blob",
    });
    return response.data;
  },

  // Tag assets
  async tagAssets(assetIds: string[], tags: string[]): Promise<void> {
    await apiClient.post("/api/assets/tag", { assetIds, tags });
  },

  // Search assets
  async searchAssets(query: string, campaignId?: string) {
    const response = await apiClient.get("/api/assets/search", {
      params: { q: query, campaignId },
    });
    return response.data.data || [];
  },

  // Get asset download URL
  getDownloadUrl(asset: Asset, format?: "jpg" | "png" | "webp"): string {
    return `${apiClient.defaults.baseURL}/api/assets/${
      asset.id
    }/download?format=${format || "jpg"}`;
  },
};

export default assetService;
