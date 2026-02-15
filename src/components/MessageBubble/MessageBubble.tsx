import { memo } from "react";
import type { Message } from "../../types";
import { formatDate } from "../../utils/formatDate";
import styles from "./MessageBubble.module.css";

interface MessageBubbleProps {
  message: Message;
  isOwnMessage: boolean;
}

export const MessageBubble = memo(function MessageBubble({
  message,
  isOwnMessage,
}: MessageBubbleProps) {
  return (
    <article
      className={`${styles.bubble} ${isOwnMessage ? styles.own : styles.other}`}
    >
      {!isOwnMessage && <span className={styles.author}>{message.author}</span>}
      <p className={styles.text}>{message.message}</p>
      <time className={styles.date} dateTime={message.createdAt}>
        {formatDate(message.createdAt)}
      </time>
    </article>
  );
});
