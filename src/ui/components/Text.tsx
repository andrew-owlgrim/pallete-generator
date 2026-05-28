import { type ElementType, type HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

// ── Types ──────────────────────────────────────────────────────────

interface TextProps extends HTMLAttributes<HTMLElement> {
  /** HTML-тег обёртки. По умолчанию p. */
  as?: ElementType;
}

// ── Component ──────────────────────────────────────────────────────

export function Text({ as: Tag = "p", className, ...props }: TextProps) {
  return <Tag className={cn("text-wrapper", className)} {...props} />;
}
