import apiClient from "./apiClient";
import type {
  Model,
  ApiResponse,
  PaginatedResponse,
  FilterOptions,
} from "../types";

export const modelService = {
  // Get all models with optional filtering
  async getModels(filters?: FilterOptions): Promise<PaginatedResponse<Model>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Model>>>(
      "/api/models/",
      { params: filters }
    );
    return (
      response.data.data || {
        items: [],
        total: 0,
        page: 1,
        pageSize: 20,
        totalPages: 0,
      }
    );
  },

  // Get model by ID
  async getModel(id: string): Promise<Model> {
    const response = await apiClient.get<ApiResponse<Model>>(
      `/api/models/${id}`
    );
    if (!response.data.data) throw new Error("Model not found");
    return response.data.data;
  },

  // Get model portfolio
  async getModelPortfolio(id: string): Promise<string[]> {
    const response = await apiClient.get<ApiResponse<string[]>>(
      `/api/models/${id}/portfolio`
    );
    return response.data.data || [];
  },

  // Search models
  async searchModels(query: string): Promise<Model[]> {
    const response = await apiClient.get<ApiResponse<Model[]>>(
      "/api/models/search",
      {
        params: { q: query },
      }
    );
    return response.data.data || [];
  },

  // Get model stats
  async getModelStats(id: string) {
    const response = await apiClient.get(`/api/models/${id}/stats`);
    return response.data.data;
  },
};

export default modelService;
