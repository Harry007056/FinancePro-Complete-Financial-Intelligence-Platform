import { apiClient } from "./apiClient";

export interface TransactionRecord {
  id: string;
  description: string;
  category: string;
  type: "income" | "expense";
  amount: number;
  date: string;
}

export const transactionService = {
  async list(): Promise<TransactionRecord[]> {
    const response = await apiClient.get<TransactionRecord[]>("/transactions");
    return response.data;
  },
};
