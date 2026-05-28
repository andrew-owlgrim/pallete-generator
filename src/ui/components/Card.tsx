import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Добавляет тонкую верхнюю границу-блик. */
  glare?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ glare, className, ...props }, ref) => (
    <div ref={ref} className={cn("card", glare && "glare", className)} {...props} />
  ),
);
Card.displayName = "Card";
