import Button from "./Button";
import Icon from "./Icon";
import { setTheme, useDark } from "../lib/theme";
import { t } from "../lib/i18n";

// Switches between light and dark. `switch` shows both choices side by side, as in the footer and menu.
export default function ThemeToggle({ variant = "icon", className = "" }) {
  const dark = useDark();

  if (variant === "icon") {
    return <Button variant="quiet" size="s" label={t("nav.toggleTheme")} icon={dark ? "sun" : "moon"} onClick={() => setTheme(!dark)} className={className} />;
  }

  const choice = (value, icon, label) => (
    <button
      type="button" aria-pressed={dark === value} onClick={() => setTheme(value)}
      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-sm leading-5 font-semibold text-fg-2 aria-pressed:bg-page aria-pressed:text-fg aria-pressed:shadow-1"
    >
      <Icon name={icon} size="s" />{label}
    </button>
  );
  return (
    <div role="group" aria-label={t("nav.toggleTheme")} className={`inline-flex gap-1 rounded-full bg-muted p-1 ${className}`}>
      {choice(false, "sun", t("nav.light"))}
      {choice(true, "moon", t("nav.dark"))}
    </div>
  );
}
