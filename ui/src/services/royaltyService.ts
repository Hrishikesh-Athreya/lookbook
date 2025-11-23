import apiClient from "./apiClient";
import type { Royalty, RoyaltyBreakdown, ApiResponse } from "../types";

export const royaltyService = {
  // Get royalty dashboard data
  async getRoyaltyDashboard(modelId: string) {
    const response = await apiClient.get(`/api/royalties/dashboard`, {
      params: { modelId },
    });
    return response.data.data;
  },

  // Get earnings breakdown
  async getEarningsBreakdown(
    modelId: string,
    period?: string
  ): Promise<RoyaltyBreakdown[]> {
    const response = await apiClient.get<ApiResponse<RoyaltyBreakdown[]>>(
      "/api/royalties/earnings",
      { params: { modelId, period } }
    );
    return response.data.data || [];
  },

  // Get payment history
  async getPaymentHistory(modelId: string): Promise<Royalty[]> {
    const response = await apiClient.get<ApiResponse<Royalty[]>>(
      "/api/royalties/history",
      { params: { modelId } }
    );
    return response.data.data || [];
  },

  // Get recent activity
  async getRecentActivity(modelId: string) {
    const response = await apiClient.get("/api/royalties/activity", {
      params: { modelId },
    });
    return response.data.data || [];
  },

  // Get earnings chart data
  async getEarningsChart(modelId: string, timeframe: string) {
    const response = await apiClient.get("/api/royalties/chart", {
      params: { modelId, timeframe },
    });
    return response.data.data || [];
  },
};

export default royaltyService;
