import { useId, useState } from "react";
import Button from "./Button";

// Hides something people rarely need behind a button that opens it.
// `summary` sits to the left of the button, and `children` show under both when open.
export default function Disclosure({ label, summary, children, className = "" }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {summary}
        <Button
          variant="quiet" size="s" iconEnd="chevron-down" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
          className={`${summary ? "" : "-ml-3.5"} [&[aria-expanded=true]>svg]:rotate-180`}
        >
          {label}
        </Button>
      </div>
      <div id={id} hidden={!open} className="mt-5 border-t border-line pt-5">{open && children}</div>
    </div>
  );
}
