import { useState, type SubmitEventHandler } from "react";
import { useMessages } from "../../hooks/useMessages";
import { MessageList } from "../MessageList/MessageList";
import { MessageInput } from "../MessageInput/MessageInput";
import styles from "./Chat.module.css";

const STORAGE_KEY = "chat-username";

export function Chat() {
  const [username, setUsername] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEY) || "";
  });
  const { messages, loading, error, send, sending, sendError } = useMessages();

  const handleSetUsername: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem("username") as HTMLInputElement;
    const name = input.value.trim();
    if (!name) return;
    localStorage.setItem(STORAGE_KEY, name);
    setUsername(name);
  };

  const handleSend = (text: string) => {
    send(text, username);
  };

  if (!username) {
    return (
      <div className={styles.welcome}>
        <form onSubmit={handleSetUsername} className={styles.welcomeForm}>
          <h1>Welcome to Chat</h1>
          <input
            name="username"
            type="text"
            placeholder="Enter your name"
            maxLength={50}
            autoFocus
            className={styles.welcomeInput}
          />
          <button type="submit" className={styles.welcomeButton}>
            Join
          </button>
        </form>
      </div>
    );
  }

  if (loading) {
    return <div className={styles.status}>Loading messages...</div>;
  }

  if (error) {
    return <div className={styles.status}>Error: {error}</div>;
  }

  return (
    <div className={styles.container}>
      <MessageList messages={messages} currentUser={username} />
      {sendError && (
        <div className={styles.sendError} role="alert">
          {sendError}
        </div>
      )}
      <MessageInput onSend={handleSend} disabled={sending} />
    </div>
  );
}
