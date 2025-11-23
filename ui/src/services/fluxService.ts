import apiClient from "./apiClient";
import type {
  GenerationRequest,
  GenerationResponse,
  RetouchRequest,
  RetouchResponse,
  ApiResponse,
  Asset,
} from "../types";

export const fluxService = {
  // Generate campaign images
  async generateCampaignImages(
    request: GenerationRequest
  ): Promise<GenerationResponse> {
    const response = await apiClient.post<ApiResponse<GenerationResponse>>(
      "/api/generate/campaign",
      request
    );
    if (!response.data.data) throw new Error("Failed to start generation");
    return response.data.data;
  },

  // Check generation status
  async checkGenerationStatus(jobId: string): Promise<GenerationResponse> {
    const response = await apiClient.get<ApiResponse<GenerationResponse>>(
      `/api/generate/status/${jobId}`
    );
    if (!response.data.data) throw new Error("Job not found");
    return response.data.data;
  },

  // Retouch images
  async retouchImages(request: RetouchRequest): Promise<RetouchResponse> {
    const response = await apiClient.post<ApiResponse<RetouchResponse>>(
      "/api/generate/retouch",
      request
    );
    if (!response.data.data) throw new Error("Failed to retouch images");
    return response.data.data;
  },

  // Create promotional variant
  async createVariant(
    assetId: string,
    variantType: string,
    modifications: Record<string, any>
  ): Promise<Asset> {
    const response = await apiClient.post<ApiResponse<Asset>>(
      "/api/generate/variant",
      { assetId, variantType, modifications }
    );
    if (!response.data.data) throw new Error("Failed to create variant");
    return response.data.data;
  },

  // Cancel generation job
  async cancelGeneration(jobId: string): Promise<void> {
    await apiClient.post(`/api/generate/${jobId}/cancel`);
  },

  // Get generation history
  async getGenerationHistory(campaignId: string) {
    const response = await apiClient.get(`/api/generate/history/${campaignId}`);
    return response.data.data || [];
  },

  // Estimate generation cost
  async estimateCost(request: Partial<GenerationRequest>): Promise<number> {
    const response = await apiClient.post<ApiResponse<{ cost: number }>>(
      "/api/generate/estimate",
      request
    );
    return response.data.data?.cost || 0;
  },

  // Regenerate a specific image with custom prompt
  async regenerateImage(
    assetId: number,
    prompt: string,
    campaignId: number
  ): Promise<{ success: boolean; new_image_url: string; message: string }> {
    const response = await apiClient.post<
      ApiResponse<{
        success: boolean;
        new_image_url: string;
        message: string;
        asset_id: number;
        seed?: number;
      }>
    >("/api/generation/regenerate", {
      asset_id: assetId,
      prompt,
      campaign_id: campaignId,
    });
    if (!response.data.data) throw new Error("Failed to regenerate image");
    return response.data.data;
  },
};

export default fluxService;
