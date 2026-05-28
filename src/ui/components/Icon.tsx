import { type ComponentProps } from "react";
import { cn } from "@/utils/cn";
import { icons, type IconName } from "@/ui/icons";

export type { IconName };

// ── Types ──────────────────────────────────────────────────────────

interface IconProps extends ComponentProps<"div"> {
  name: IconName;
}

// ── Component ──────────────────────────────────────────────────────

export const Icon = ({ name, className, ...props }: IconProps) => {
  const Svg = icons[name];
  return (
    <div className={cn("icon-wrapper", className)} {...props}>
      <Svg className="icon" aria-hidden="true" />
    </div>
  );
};
