import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "@/utils/cn";

export type LabelSkin = "form" | "meta" | "hint";

export interface LabelProps
  extends ComponentPropsWithoutRef<typeof LabelPrimitive.Root> {
  skin?: LabelSkin;
}

export const Label = forwardRef<
  ElementRef<typeof LabelPrimitive.Root>,
  LabelProps
>(({ skin = "form", className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(`skin-label-${skin}`, className)}
    {...props}
  />
));
Label.displayName = "Label";
