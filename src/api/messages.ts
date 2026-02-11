import type { FetchMessagesParams, Message, SendMessageParams } from "../types";
import { API_URL, AUTH_TOKEN } from "../utils/constants";

const headers = {
  Authorization: `Bearer ${AUTH_TOKEN}`,
  "Content-type": "application/json",
};

export async function fetchMessages(
  params?: FetchMessagesParams
): Promise<Message[]> {
  const url = new URL(`${API_URL}/messages`);
  if (params?.after) {
    url.searchParams.set("after", params.after);
  }
  if (params?.before) {
    url.searchParams.set("before", params.before);
  }
  if (params?.limit) {
    url.searchParams.set("limit", params.limit.toString());
  }

  const response = await fetch(url.toString(), { headers });
  if (!response.ok) {
    throw new Error("Failed to fetch messages");
  }
  return response.json();
}

export async function sendMessages(
  params?: SendMessageParams
): Promise<Message[]> {
  const url = new URL(`${API_URL}/send-messages`);

  const response = await fetch(url.toString(), { headers, method: "POST", body: JSON.stringify(params) });
  if (!response.ok) {
    throw new Error("Failed to send message");
  }
  return response.json();
}
