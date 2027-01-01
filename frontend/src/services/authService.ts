import { apiClient } from "./apiClient";

export interface DemoProfile {
  name: string;
  email: string;
}

export const authService = {
  async getProfile(): Promise<DemoProfile> {
    const response = await apiClient.get<DemoProfile>("/auth/profile");
    return response.data;
  },
};
