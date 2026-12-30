import { useId, useState } from "react";
import Icon from "./Icon";
import { FieldError, Hint, Label } from "./Field";
import { t } from "../lib/i18n";
import { shrinkPhoto } from "../lib/photos";

// Picks a photo, or with `documents` also a PDF, which only the people working on an idea can see.
// `onChange` gets the file, or null.
export default function FileField({ label, hint, error, optional, documents = false, onChange }) {
  const id = useId();
  const [chosen, setChosen] = useState("");

  const pick = async (event) => {
    const input = event.target;
    const file = input.files[0] || null;
    setChosen(file?.name || "");
    // Holds the form back until the smaller copy is ready.
    input.setCustomValidity(t("common.preparingFile"));
    onChange(await shrinkPhoto(file));
    input.setCustomValidity("");
  };

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <span id={`${id}-label`}><Label as="span" optional={optional}>{label}</Label></span>
      <div className="flex items-center gap-4 rounded-md border-[1.5px] border-dashed border-line-input bg-subtle p-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink">
        <span className="grid size-12 shrink-0 place-items-center rounded-[12px] border border-line bg-page text-fg-2">
          <Icon name={documents ? "lock" : "image"} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <label id={`${id}-choose`} htmlFor={id} className="cursor-pointer font-semibold text-fg underline underline-offset-[3px]">
            {documents ? t("common.chooseFile") : t("common.choosePhoto")}
          </label>
          {chosen && <span className="truncate type-small text-fg-2">{chosen}</span>}
          {hint && <Hint id={`${id}-hint`}>{hint}</Hint>}
        </div>
        <input
          id={id} type="file" className="sr-only" aria-labelledby={`${id}-label ${id}-choose`} aria-describedby={hint ? `${id}-hint` : undefined} aria-invalid={Boolean(error) || undefined}
          accept={documents ? "image/jpeg,image/png,image/webp,application/pdf" : "image/jpeg,image/png,image/webp"}
          onChange={pick}
        />
      </div>
      <FieldError>{error}</FieldError>
    </div>
  );
}
