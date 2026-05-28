import { forwardRef } from "react";
import { Button, type ButtonProps } from "./Button";
import { cn } from "@/utils/cn";

/**
 * Квадратный вариант Button — для одиночных иконок.
 * Skin по умолчанию ghost (как иконки в шапке скриншота).
 */
export const IconButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ skin = "ghost", className, ...props }, ref) => (
    <Button
      ref={ref}
      skin={skin}
      className={cn("skin-button-icon", className)}
      {...props}
    />
  ),
);
IconButton.displayName = "IconButton";
