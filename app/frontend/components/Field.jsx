import { useId } from "react";
import Text from "./Text";
import { t } from "../lib/i18n";

const inputClass =
  "block min-h-11 w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-400";

export function FieldError({ id, children }) {
  return (
    <p id={id} role={children ? "alert" : undefined} className="mt-1 text-sm font-medium text-gray-900 empty:hidden dark:text-gray-100">
      {children}
    </p>
  );
}

// Fields that belong together under one title.
export function FieldGroup({ legend, children, ...props }) {
  return (
    <fieldset className="space-y-4 disabled:opacity-70" {...props}>
      <Text as="legend" tone="strong" className="mb-3 font-semibold">{legend}</Text>
      {children}
    </fieldset>
  );
}

// A labelled input. `as` can be "input", "textarea" or "select".
// `hideLabel` keeps the label for screen readers only. `className` places the field.
export default function Field({ label, hideLabel = false, hint, error, optional, as: Input = "input", className = "", ...props }) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "mb-1 block text-sm font-medium text-gray-900 dark:text-gray-100"}>
        {label}
        {optional && <span className="font-normal text-gray-600 dark:text-gray-400"> ({t("common.optional")})</span>}
      </label>
      <Input id={id} className={inputClass} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props} />
      {hint && <Text id={`${id}-hint`} tone="muted" size="small" className="mt-1">{hint}</Text>}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
