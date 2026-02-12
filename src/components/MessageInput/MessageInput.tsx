import { useState, type FC, type SubmitEventHandler } from "react";
import { MESSAGE_MAX_LENGTH } from "../../utils/constants";
import styles from "./MessageInput.module.css";

interface MessageInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}
export const MessageInput: FC<MessageInputProps> = ({
  onSend,
  disabled,
}: MessageInputProps) => {
  const [text, setText] = useState("");

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    const trimmed = text.trim();
    if (!trimmed || disabled) return;

    onSend(trimmed);
    setText("");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="Message"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={MESSAGE_MAX_LENGTH}
        disabled={disabled}
        aria-label="Type a message"
      />
      <button
        className={styles.button}
        type="submit"
        disabled={disabled || !text.trim()}
      >
        Send
      </button>
    </form>
  )
};
