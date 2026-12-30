import { useId } from "react";
import { FieldError, FieldGroup } from "./Field";

const focusRing = "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink";

function Box({ type, ...props }) {
  const round = type === "radio" ? "rounded-full" : "rounded-xs";
  return (
    <span className="relative mt-px grid size-[22px] shrink-0 place-items-center">
      <input
        type={type}
        className={`peer absolute inset-0 m-0 cursor-pointer appearance-none border-[1.5px] border-line-input bg-page focus-visible:outline-none ${round} ${type === "radio" ? "checked:border-2 checked:border-ink" : "checked:border-ink checked:bg-ink"} disabled:cursor-not-allowed disabled:opacity-60`}
        {...props}
      />
      {type === "radio"
        ? <span aria-hidden="true" className="pointer-events-none hidden size-2.5 rounded-full bg-ink peer-checked:block" />
        : <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none hidden size-4 fill-none stroke-on-ink stroke-[3] peer-checked:block [stroke-linecap:round] [stroke-linejoin:round]"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
    </span>
  );
}

// A tick box with its words.
export function Checkbox({ children, className = "", ...props }) {
  return (
    <label className={`flex cursor-pointer items-start gap-3 rounded-xs text-base leading-6 text-fg ${focusRing} ${className}`}>
      <Box type="checkbox" {...props} />
      <span className="min-w-0 flex-1">{children}</span>
    </label>
  );
}

const columnClasses = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" };

// One answer out of a few, each in its own box. `options` are { value, label }, where a label can be any element.
export function ChoiceGroup({ legend, hint, name, value, options, onChange, columns = 1, error, required, className = "" }) {
  return (
    <FieldGroup legend={legend} hint={hint} className={className}>
      <div className={`grid gap-2 ${columnClasses[columns]}`}>
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-start gap-3 rounded-md border border-line-strong bg-page px-4 py-3.5 text-base leading-6 text-fg transition-colors hover:border-line-input has-[:checked]:border-ink has-[:checked]:bg-ink-soft has-[:checked]:shadow-[inset_0_0_0_1px_var(--ink)] ${focusRing}`}
          >
            <Box type="radio" name={name} value={option.value} checked={value === option.value} required={required} onChange={() => onChange(option.value)} />
            <span className="min-w-0 flex-1">{option.label}</span>
          </label>
        ))}
      </div>
      {error && <div className="mt-2"><FieldError>{error}</FieldError></div>}
    </FieldGroup>
  );
}

// One answer out of several short ones, as a row of pills.
export function ChipGroup({ legend, name, value, options, onChange, error, className = "" }) {
  const autoName = useId();
  return (
    <FieldGroup legend={legend} className={className}>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={`relative inline-flex h-10 cursor-pointer items-center rounded-full border border-line-strong bg-page px-4 text-[15px] leading-5 font-medium whitespace-nowrap text-fg hover:border-line-input has-[:checked]:border-fg has-[:checked]:bg-fg has-[:checked]:text-page ${focusRing}`}
          >
            <input type="radio" name={name || autoName} value={option.value} checked={value === option.value} onChange={() => onChange(option.value)} className="pointer-events-none absolute opacity-0" />
            {option.label}
          </label>
        ))}
      </div>
      {error && <div className="mt-2"><FieldError>{error}</FieldError></div>}
    </FieldGroup>
  );
}

// Several things to pick from a numbered list, each with a line of detail. Unticked ones fade.
// `options` are { value, label, detail }, `value` the list of ticked values.
export function CheckboxList({ legend, options, value, onChange }) {
  const toggle = (option) => onChange(value.includes(option) ? value.filter((other) => other !== option) : [...value, option]);
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">{legend}</legend>
      <ol>
        {options.map((option, i) => {
          const on = value.includes(option.value);
          return (
            <li key={option.value} className="border-t border-line py-3.5 last:border-b">
              <Checkbox checked={on} onChange={() => toggle(option.value)}>
                <span className="flex gap-3">
                  <span className={`type-num w-6 shrink-0 text-lg leading-6 ${on ? "text-fg-3" : "text-fg-off"}`}>{i + 1}</span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className={on ? "font-medium text-fg" : "text-fg-3"}>{option.label}</span>
                    {option.detail && <span className="type-small text-fg-3">{option.detail}</span>}
                  </span>
                </span>
              </Checkbox>
            </li>
          );
        })}
      </ol>
    </fieldset>
  );
}
