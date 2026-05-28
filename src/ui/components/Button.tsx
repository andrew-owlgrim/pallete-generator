import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/utils/cn";

export type ButtonSkin = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  skin?: ButtonSkin;
  size?: ButtonSize;
  /** Рендерить через Radix Slot — позволяет навесить стиль на <a>, <Link> и т.п. */
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      skin = "secondary",
      size = "md",
      asChild,
      className,
      type,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        className={cn(
          "skin-button",
          `skin-button-${skin}`,
          size !== "md" && `skin-button-${size}`,
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
