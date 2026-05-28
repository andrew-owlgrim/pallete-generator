import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export type CardSkin = "default" | "floating" | "popover";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  skin?: CardSkin;
}

const skinClass: Record<CardSkin, string> = {
  default: "skin-card",
  floating: "skin-card-floating",
  popover: "skin-card-popover",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ skin = "default", className, ...props }, ref) => (
    <div ref={ref} className={cn(skinClass[skin], className)} {...props} />
  ),
);
Card.displayName = "Card";
