import { useState } from "react";
import { t } from "../lib/i18n";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  function toggle() {
    document.documentElement.classList.toggle("dark", !dark);
    localStorage.setItem("theme", dark ? "light" : "dark");
    setDark(!dark);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("nav.toggleTheme")}
      className="rounded-md border border-gray-200 px-2 py-1 text-sm text-gray-600 hover:text-gray-900 dark:border-gray-700 dark:text-gray-400 dark:hover:text-gray-100"
    >
      {dark ? t("nav.light") : t("nav.dark")}
    </button>
  );
}
