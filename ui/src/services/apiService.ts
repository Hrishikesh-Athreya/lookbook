// services/apiService.ts

export interface PromptItem {
  type: "ad" | "promotion";
  model_id: string;
  prompt: string;
  product_image_url?: string;
  promotional_text?: string;
}

export interface GenerateRequest {
  prompts: PromptItem[];
}

export interface GenerateResponse {
  __root__: string[];
}

const API_BASE_URL = "http://localhost:8000"; // Adjust port as needed

class APIService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Generate images based on prompts
   */
  async generateImages(request: GenerateRequest): Promise<string[]> {
    try {
      const response = await fetch(`${this.baseUrl}/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.detail || `API request failed with status ${response.status}`
        );
      }

      const data: GenerateResponse = await response.json();
      return data.__root__;
    } catch (error) {
      console.error("Error generating images:", error);
      throw error;
    }
  }

  /**
   * Health check endpoint (optional)
   */
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/health`, {
        method: "GET",
      });
      return response.ok;
    } catch (error) {
      console.error("Health check failed:", error);
      return false;
    }
  }
}

export const apiService = new APIService();