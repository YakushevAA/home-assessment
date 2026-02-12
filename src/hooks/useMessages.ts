import { useState, useEffect, useCallback } from "react";
import { fetchMessages, sendMessage } from "../api/messages";
import { POLLING_INTERVAL } from "../utils/constants";
import type { Message } from "../types";

export function useMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchMessages()
      .then((data) => {
        setMessages(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const interval = setInterval(async () => {
      if (messages.length === 0) return;

      const lastTimestamp = messages[messages.length - 1].createdAt;

      try {
        const newMessages = await fetchMessages({ after: lastTimestamp });
        if (newMessages.length > 0) {
          setMessages((prev) => [...prev, ...newMessages]);
        }
      } catch {
        // we ignore error to not stop polling
      }
    }, POLLING_INTERVAL);

    return () => clearInterval(interval);
  }, [messages]);

  const send = useCallback(async (text: string, author: string) => {
    const saved = await sendMessage({ message: text, author });
    setMessages((prev) => [...prev, saved]);
  }, []);

  return { messages, loading, error, send };
}
