import axios from "axios";
import { apiClient } from "./apiClient";

export interface AssistantReply {
  text: string;
  source: "connected" | "demo";
}

function demoReply(message: string): AssistantReply {
  return {
    text: `**Demo response**\n\nA useful first step is to make your goal specific and time-bound. For “${message.slice(0, 70)}${message.length > 70 ? "…" : ""}”, write down the amount, your target date, and what you can comfortably set aside each month. Then review the plan regularly. This is general educational information, not personal financial advice.`,
    source: "demo",
  };
}

export async function sendAssistantMessage(message: string): Promise<AssistantReply> {
  try {
    const response = await apiClient.post<{ reply: string }>("/assistant/chat", { message });
    if (typeof response.data?.reply !== "string" || !response.data.reply.trim()) return demoReply(message);
    return { text: response.data.reply, source: "connected" };
  } catch (error) {
    if (!axios.isAxiosError(error)) throw error;
    return demoReply(message);
  }
}
