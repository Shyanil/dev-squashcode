import type { ReactNode } from "react";

export type Accent = string | "auto" | false;

const SMALL = /^(a|an|the|to|for|of|in|on|it|our|you|and|is|be|by)$/i;

/**
 * Every section heading is two-tone: the opening in ink, the closing phrase in the pink gradient.
 * auto: the last sentence if there are several, else the part after the last comma, else the last
 * two words (one more if one of them is a small word), never the whole heading.
 */
function accentOf(text: string): string {
  const sentences = text.match(/[^.?!]+[.?!]+/g);
  if (sentences && sentences.length > 1) return sentences[sentences.length - 1].trim();
  const comma = text.lastIndexOf(", ");
  if (comma > 0) return text.slice(comma + 2);
  const words = text.trim().split(/\s+/);
  let n = Math.min(2, words.length - 1);
  if (n === 2 && words.slice(-2).some((w) => SMALL.test(w.replace(/[^\w']/g, "")))) n = 3;
  if (n >= words.length) n = words.length - 1 >= 2 ? 2 : 1;
  if (n >= words.length) return "";
  return words.slice(-n).join(" ");
}

export function twoTone(children: ReactNode, accent: Accent = "auto"): ReactNode {
  if (typeof children !== "string" || accent === false) return children;
  const tail = accent && accent !== "auto" ? accent : accentOf(children);
  const at = tail ? children.lastIndexOf(tail) : -1;
  if (at <= 0) return children;
  return (
    <>
      {children.slice(0, at)}
      <span className="text-gradient">{children.slice(at)}</span>
    </>
  );
}
