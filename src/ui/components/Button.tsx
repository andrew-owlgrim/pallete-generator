import { forwardRef, type ButtonHTMLAttributes } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/utils/cn";

// ── Types ──────────────────────────────────────────────────────────

type Variant = "fill" | "tile" | "ghost";
type Size = "xs" | "sm" | "md" | "lg" | "xl";
type Shape = "square" | "round" | "capsule";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  shape?: Shape;
  muted?: boolean;
  /** Показывает спиннер и блокирует кнопку. */
  loading?: boolean;
  /** Рендерить через Radix Slot — позволяет навесить стиль на <a>, <Link> и т.п. */
  asChild?: boolean;
}

// ── Component ──────────────────────────────────────────────────────

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant,
      size,
      shape,
      muted,
      loading,
      asChild,
      className,
      type,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cn(
          "btn",
          variant && `btn-${variant}`,
          size && `btn-${size}`,
          shape && `btn-${shape}`,
          muted && "btn-muted",
          className,
        )}
        {...props}
      >
        {!asChild && loading && <span className="btn-spinner" aria-hidden="true" />}
        {children}
      </Comp>
    );
  },
);
Button.displayName = "Button";
