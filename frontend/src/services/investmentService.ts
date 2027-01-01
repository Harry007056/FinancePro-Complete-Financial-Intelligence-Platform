import { apiClient } from "./apiClient";

export interface PortfolioSummary {
  invested: number;
  currentValue: number;
  categories: Array<{ name: string; value: number }>;
}

export const investmentService = {
  async getPortfolio(): Promise<PortfolioSummary> {
    const response = await apiClient.get<PortfolioSummary>("/investments");
    return response.data;
  },
};
