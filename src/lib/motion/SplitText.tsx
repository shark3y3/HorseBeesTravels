import type { HTMLAttributes } from "react";

type SplitTextProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  highlights?: readonly string[];
  text: string;
};

export function SplitText({ highlights = [], text, ...props }: SplitTextProps) {
  const words = text.trim().split(/\s+/);
  const highlightedWords = new Set(highlights.map((word) => word.toLowerCase()));

  return (
    <span {...props} aria-label={text} role="text">
      {words.map((word, index) => (
        <span
          aria-hidden="true"
          className={
            highlightedWords.has(word.replace(/[.,!?;:]+$/, "").toLowerCase())
              ? "split-text__word split-text__word--highlight"
              : "split-text__word"
          }
          data-split-word
          key={`${word}-${index}`}
        >
          {word}
          {index < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </span>
  );
}
