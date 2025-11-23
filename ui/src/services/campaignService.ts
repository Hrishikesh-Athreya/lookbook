import apiClient from "./apiClient";
import type {
  Campaign,
  ApiResponse,
  PaginatedResponse,
  CampaignSettings,
} from "../types";

export const campaignService = {
  // Get all campaigns
  async getCampaigns(): Promise<Campaign[]> {
    const response = await apiClient.get<ApiResponse<Campaign[]>>(
      "/api/campaigns/"
    );
    return response.data.data || [];
  },

  // Get campaign by ID
  async getCampaign(id: string): Promise<Campaign> {
    const response = await apiClient.get<ApiResponse<Campaign>>(
      `/api/campaigns/${id}`
    );
    if (!response.data.data) throw new Error("Campaign not found");
    return response.data.data;
  },

  // Create new campaign
  async createCampaign(campaign: Partial<Campaign>): Promise<Campaign> {
    const response = await apiClient.post<ApiResponse<Campaign>>(
      "/api/campaigns/",
      campaign
    );
    if (!response.data.data) throw new Error("Failed to create campaign");
    return response.data.data;
  },

  // Update campaign
  async updateCampaign(
    id: string,
    updates: Partial<Campaign>
  ): Promise<Campaign> {
    const response = await apiClient.put<ApiResponse<Campaign>>(
      `/api/campaigns/${id}`,
      updates
    );
    if (!response.data.data) throw new Error("Failed to update campaign");
    return response.data.data;
  },

  // Delete campaign
  async deleteCampaign(id: string): Promise<void> {
    await apiClient.delete(`/api/campaigns/${id}`);
  },

  // Update campaign settings
  async updateCampaignSettings(
    id: string,
    settings: CampaignSettings
  ): Promise<Campaign> {
    const response = await apiClient.put<ApiResponse<Campaign>>(
      `/api/campaigns/${id}/settings`,
      settings
    );
    if (!response.data.data) throw new Error("Failed to update settings");
    return response.data.data;
  },

  // Get campaign assets
  async getCampaignAssets(id: string) {
    const response = await apiClient.get(`/api/campaigns/${id}/assets`);
    return response.data.data || [];
  },

  // Duplicate campaign
  async duplicateCampaign(id: string): Promise<Campaign> {
    const response = await apiClient.post<ApiResponse<Campaign>>(
      `/api/campaigns/${id}/duplicate`
    );
    if (!response.data.data) throw new Error("Failed to duplicate campaign");
    return response.data.data;
  },
};

export default campaignService;
