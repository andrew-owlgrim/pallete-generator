import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
} from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { cn } from "@/utils/cn";
import { Icon } from "@/ui/components/Icon";

export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;

export const SelectTrigger = forwardRef<
  ComponentRef<typeof SelectPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex h-[36px] w-full items-center justify-between gap-[8px] rounded-md",
      "bg-tile text-main border border-border px-[12px] text-md",
      "transition-colors hover:border-second",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      "[&>span]:line-clamp-1",
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon>
      <Icon name="chevronDown" className="size-[16px] text-muted opacity-80" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

export const SelectContent = forwardRef<
  ComponentRef<typeof SelectPrimitive.Content>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      position={position}
      className={cn(
        "relative z-50 overflow-hidden min-w-[8rem] card p-[4px]",
        "transition-opacity duration-[150ms]",
        "data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
        position === "popper" &&
          "data-[side=bottom]:translate-y-[4px] data-[side=top]:-translate-y-[4px]",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ScrollUpButton className="flex justify-center py-[4px]">
        <Icon name="chevronUp" className="size-[16px] text-muted" />
      </SelectPrimitive.ScrollUpButton>
      <SelectPrimitive.Viewport className="p-[4px]">
        {children}
      </SelectPrimitive.Viewport>
      <SelectPrimitive.ScrollDownButton className="flex justify-center py-[4px]">
        <Icon name="chevronDown" className="size-[16px] text-muted" />
      </SelectPrimitive.ScrollDownButton>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName;

export const SelectItem = forwardRef<
  ComponentRef<typeof SelectPrimitive.Item>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-pointer select-none items-center",
      "rounded-sm py-[6px] pl-[28px] pr-[8px] text-md text-main outline-none",
      "transition-colors data-[highlighted]:bg-tile",
      "data-[disabled]:opacity-50 data-[disabled]:pointer-events-none",
      className,
    )}
    {...props}
  >
    <span className="absolute left-[8px] flex size-[16px] items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Icon name="check" className="size-[14px]" />
      </SelectPrimitive.ItemIndicator>
    </span>
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

export const SelectLabel = forwardRef<
  ComponentRef<typeof SelectPrimitive.Label>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn("skin-label-meta px-[8px] py-[6px]", className)}
    {...props}
  />
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

export const SelectSeparator = forwardRef<
  ComponentRef<typeof SelectPrimitive.Separator>,
  ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn("-mx-[4px] my-[4px] h-px bg-border", className)}
    {...props}
  />
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;
