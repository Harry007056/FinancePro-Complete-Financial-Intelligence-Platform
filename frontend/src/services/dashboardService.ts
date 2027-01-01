import { apiClient } from "./apiClient";

export interface DashboardSummary {
  balance: number;
  income: number;
  expenses: number;
  savings: number;
}

export const dashboardService = {
  async getSummary(): Promise<DashboardSummary> {
    const response = await apiClient.get<DashboardSummary>("/dashboard");
    return response.data;
  },
};
