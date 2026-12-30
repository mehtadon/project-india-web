import { useId } from "react";
import Button from "./Button";
import { FieldError, Hint, Label, inputClasses } from "./Field";

// One text box with its button on the same line, such as an email and Add.
export default function InlineField({ label, hint, error, button, processing, onSubmit, className = "", ...props }) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <form onSubmit={(event) => { event.preventDefault(); onSubmit(); }} className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <Label htmlFor={id}>{label}</Label>
      <div className="flex gap-2">
        <input id={id} className={`${inputClasses} w-full min-w-0 flex-1`} aria-describedby={describedBy} aria-invalid={Boolean(error) || undefined} {...props} />
        <Button type="submit" variant="secondary" busy={processing} disabled={processing}>{button}</Button>
      </div>
      {hint && <Hint id={`${id}-hint`}>{hint}</Hint>}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </form>
  );
}
