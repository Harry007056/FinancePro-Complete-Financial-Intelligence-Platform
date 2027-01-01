import { apiClient } from "./apiClient";
import type { CalculatorId } from "../utils/finance/calculations";

export const calculatorService = {
  async saveCalculation(calculator: CalculatorId, inputs: Record<string, number>): Promise<void> {
    await apiClient.post("/calculations", { calculator, inputs });
  },
};
