import React, {
  createContext,
  forwardRef,
  useContext,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/utils/cn";

// ── Types ──────────────────────────────────────────────────────────

type Variant = "tile" | "ghost";

interface CtxValue {
  nativeProps: InputHTMLAttributes<HTMLInputElement>;
  mono: boolean;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Вариант обёртки. По умолчанию tile. */
  variant?: Variant;
  /** Моноширинный шрифт — для hex / rgb / oklch строк. */
  mono?: boolean;
  /** Дополнительные элементы внутри textbox (иконки, кнопки, слоты). */
  children?: ReactNode;
  /** Класс для обёртки .textbox. */
  wrapperClassName?: string;
}

// ── Context ────────────────────────────────────────────────────────

const InputCtx = createContext<CtxValue>({ nativeProps: {}, mono: false });

// ── Input.Field ────────────────────────────────────────────────────
// Рендерит нативный <input> на своём месте внутри children.
// Читает пропсы из контекста; локальные пропсы имеют приоритет.

const Field = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...fieldProps }, ref) => {
    const {
      nativeProps: { className: ctxClass, ...ctxProps },
      mono,
    } = useContext(InputCtx);

    return (
      <input
        ref={ref}
        className={cn("input", mono && "input-mono", ctxClass, className)}
        {...ctxProps}
        {...fieldProps}
      />
    );
  },
);
Field.displayName = "Input.Field";

// ── Input ──────────────────────────────────────────────────────────

const InputRoot = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      children,
      variant = "tile",
      mono = false,
      wrapperClassName,
      className,
      ...nativeProps
    },
    ref,
  ) => {
    const hasField = React.Children.toArray(children).some(
      (child) => React.isValidElement(child) && child.type === Field,
    );

    return (
      <InputCtx.Provider value={{ nativeProps: { className, ...nativeProps }, mono }}>
        <div className={cn("textbox", `textbox-${variant}`, wrapperClassName)}>
          {children}
          {!hasField && (
            <input
              ref={ref}
              className={cn("input", mono && "input-mono", className)}
              {...nativeProps}
            />
          )}
        </div>
      </InputCtx.Provider>
    );
  },
);
InputRoot.displayName = "Input";

// ── Export ─────────────────────────────────────────────────────────

export const Input = Object.assign(InputRoot, { Field });
