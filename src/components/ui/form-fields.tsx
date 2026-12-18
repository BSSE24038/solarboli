import * as React from "react";
import { cn } from "@/lib/utils";

export const inputBaseClasses =
  "min-h-11 w-full rounded-sm border border-rule-strong bg-paper-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-55";

interface FieldLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function FieldLabel({
  className,
  children,
  required,
  ...props
}: FieldLabelProps) {
  return (
    <label
      className={cn("block text-sm font-medium text-ink", className)}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-1 font-mono text-xs text-terracotta" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export function FieldError({
  id,
  message,
}: {
  id?: string;
  message?: string;
}) {
  return (
    <p
      id={id}
      aria-live="polite"
      className="mt-1.5 min-h-[1.1rem] text-xs font-medium text-terracotta"
    >
      {message ?? ""}
    </p>
  );
}

export const TextInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }
>(({ className, hasError, ...props }, ref) => (
  <input
    ref={ref}
    aria-invalid={hasError || undefined}
    className={cn(
      inputBaseClasses,
      hasError && "border-terracotta focus-visible:outline-terracotta",
      className,
    )}
    {...props}
  />
));
TextInput.displayName = "TextInput";

export const TextArea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean }
>(({ className, hasError, ...props }, ref) => (
  <textarea
    ref={ref}
    aria-invalid={hasError || undefined}
    className={cn(
      inputBaseClasses,
      "min-h-28 resize-y",
      hasError && "border-terracotta focus-visible:outline-terracotta",
      className,
    )}
    {...props}
  />
));
TextArea.displayName = "TextArea";
