import { FieldError, FieldGroup, inputClasses } from "./Field";

// A date and a time side by side, for when something starts or ends.
// `value` and `onChange` use one "2027-01-10T07:00" string, as the server expects.
export default function DateTimeField({ legend, value, onChange, error, required, dateLabel, timeLabel, min }) {
  const [date = "", time = ""] = value ? value.split("T") : [];
  const change = (nextDate, nextTime) => onChange(`${nextDate}T${nextTime}`);
  return (
    <FieldGroup legend={legend}>
      <div className="flex gap-2">
        <input
          type="date" aria-label={dateLabel} required={required} value={date} min={min?.split("T")[0]} aria-invalid={Boolean(error) || undefined}
          onChange={(e) => change(e.target.value, time)} className={`${inputClasses} min-w-0 flex-1`}
        />
        <input
          type="time" aria-label={timeLabel} required={required} value={time} aria-invalid={Boolean(error) || undefined}
          onChange={(e) => change(date, e.target.value)} className={`${inputClasses} w-[132px] shrink-0`}
        />
      </div>
      {error && <div className="mt-2"><FieldError>{error}</FieldError></div>}
    </FieldGroup>
  );
}
