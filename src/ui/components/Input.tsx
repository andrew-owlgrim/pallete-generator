import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Моноширинный шрифт — для hex / rgb / oklch строк. */
  mono?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ mono, className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn("skin-input", mono && "skin-input-mono", className)}
      {...props}
    />
  ),
);
Input.displayName = "Input";
