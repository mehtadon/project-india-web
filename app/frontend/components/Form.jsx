import Button from "./Button";
import Notice from "./Notice";
import { t } from "../lib/i18n";

// Every form: its fields, a summary of what to fix, and its submit button. `submit` is the text on the button.
// `cancel` is the page to go back to. `block` makes the button full width on every screen, as on sign in.
// `variant` and `size` are the submit button's. `spaced` puts more room between fields.
// `end` puts the button at the end of the line, as under a comment box.
export default function Form({ onSubmit, submit, processing, errors, variant = "primary", size = "m", block = false, cancel, spaced = false, end = false, className = "", children }) {
  const messages = Object.values(errors || {}).filter(Boolean);

  return (
    <form onSubmit={(event) => { event.preventDefault(); onSubmit(); }} className={`flex flex-col ${spaced ? "gap-8" : "gap-6"} ${className}`}>
      {messages.length > 1 && (
        <Notice tone="danger">
          <p className="font-semibold">{t("common.checkThese")}</p>
          <ul className="mt-1 list-disc pl-5">{messages.map((message) => <li key={message}>{message}</li>)}</ul>
        </Notice>
      )}
      {children}
      <div className={`flex flex-wrap items-center gap-3 ${end ? "justify-end" : ""}`}>
        <Button type="submit" variant={variant} size={size} busy={processing} disabled={processing} className={block ? "w-full" : "w-full sm:w-auto"}>{submit}</Button>
        {cancel && <Button to={cancel} variant="quiet" size={size}>{t("common.cancel")}</Button>}
      </div>
    </form>
  );
}
