import { useId } from "react";
import Icon from "./Icon";
import { t } from "../lib/i18n";

// The look of a text box, apart from its size and shape.
const look =
  "block border border-line-input bg-page py-3 text-fg transition-[border-color,box-shadow] " +
  "placeholder:text-fg-3 hover:border-fg-2 focus:border-ink focus:shadow-[0_0_0_1px_var(--ink),0_0_0_5px_var(--ink-ring)] focus:outline-none " +
  "aria-invalid:border-danger aria-invalid:shadow-[0_0_0_1px_var(--danger)] " +
  "disabled:border-line-strong disabled:bg-subtle disabled:text-fg-off";
const shapes = {
  input: "min-h-12 rounded-sm px-3.5 text-base leading-[22px]",
  textarea: "min-h-[132px] rounded-sm px-3.5 text-base leading-6 resize-y",
  select: "min-h-12 rounded-sm pl-3.5 pr-11 text-base leading-[22px] appearance-none cursor-pointer",
  large: "min-h-14 rounded-full px-[22px] text-[17px] leading-[22px]",
};

// A text box's look, for one outside Field. It sets no width: add w-full, flex-1 or a fixed width.
export const inputClasses = `${look} ${shapes.input}`;

// `size` is label, or title for the one big field of a page, such as a search box.
export function Label({ htmlFor, as: Tag = "label", optional, size = "label", className = "", children }) {
  return (
    <Tag htmlFor={htmlFor} className={`${size === "title" ? "type-h3" : "type-label"} text-fg ${className}`}>
      {children}
      {optional && <span className="font-normal text-fg-3"> ({t("common.optional")})</span>}
    </Tag>
  );
}

export function Hint({ id, children }) {
  return <p id={id} className="text-sm leading-5 text-fg-3">{children}</p>;
}

export function FieldError({ id, children }) {
  return (
    <p id={id} role={children ? "alert" : undefined} className="flex items-start gap-1.5 text-sm leading-5 font-medium text-danger empty:hidden">
      {children && <><Icon name="error" size="s" className="mt-0.5" /><span>{children}</span></>}
    </p>
  );
}

// Fields that belong together under one title.
export function FieldGroup({ legend, hint, size = "label", children, className = "", ...props }) {
  const legendClasses = size === "title" ? "type-h4 mb-4" : "type-label mb-2";
  return (
    <fieldset className={`min-w-0 ${className}`} {...props}>
      <legend className={`text-fg ${legendClasses}`}>{legend}</legend>
      {hint && <div className="-mt-1 mb-2"><Hint>{hint}</Hint></div>}
      {children}
    </fieldset>
  );
}

// A labelled text box, long text or list. `as` can be "input", "textarea" or "select".
// `hideLabel` keeps the label for screen readers only. `labelAction` sits at the end of the label's line.
// `icon` goes inside the box, and `large` makes it a big rounded search box. `className` places the field.
export default function Field({ label, hideLabel = false, labelAction, hint, error, optional, icon, large = false, as: Input = "input", name, id: givenId, className = "", ...props }) {
  const autoId = useId();
  const id = givenId || (name ? `field-${name}` : autoId);
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const padForIcon = icon ? (large ? "pl-[52px]" : "pl-11") : "";

  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <div className={hideLabel ? "sr-only" : "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"}>
        <Label htmlFor={id} optional={optional} size={large ? "title" : "label"}>{label}</Label>
        {labelAction}
      </div>
      <div className="relative">
        {icon && <Icon name={icon} className={`pointer-events-none absolute text-fg-3 ${large ? "top-[18px] left-5" : "top-3.5 left-3.5"}`} />}
        <Input id={id} name={name} className={`${look} w-full ${shapes[large ? "large" : Input]} ${padForIcon}`} aria-invalid={Boolean(error) || undefined} aria-describedby={describedBy} {...props} />
        {Input === "select" && <Icon name="chevron-down" className="pointer-events-none absolute top-3.5 right-3.5 text-fg-2" />}
      </div>
      {hint && <Hint id={`${id}-hint`}>{hint}</Hint>}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
