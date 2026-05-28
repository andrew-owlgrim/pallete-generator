import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/utils/cn";

export type PillSkin = "default" | "ghost";

export interface PillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  skin?: PillSkin;
  asChild?: boolean;
}

const skinClass: Record<PillSkin, string> = {
  default: "skin-pill",
  ghost: "skin-pill skin-pill-ghost",
};

export const Pill = forwardRef<HTMLButtonElement, PillProps>(
  ({ skin = "default", asChild, className, type, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        className={cn(skinClass[skin], className)}
        {...props}
      />
    );
  },
);
Pill.displayName = "Pill";
