import type { HTMLAttributes } from "react";

type SplitTextProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  text: string;
};

export function SplitText({ text, ...props }: SplitTextProps) {
  const words = text.trim().split(/\s+/);

  return (
    <span {...props} aria-label={text} role="text">
      {words.map((word, index) => (
        <span aria-hidden="true" data-split-word key={`${word}-${index}`}>
          {word}
          {index < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </span>
  );
}
