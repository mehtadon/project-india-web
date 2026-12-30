import { useSyncExternalStore } from "react";

// The reader's light or dark choice. The page starts in the right one through a script in the layout,
// and every switch on the page (header, menu, footer) stays in step through this store.
const listeners = new Set();
const isDark = () => document.documentElement.classList.contains("dark");

export function setTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
  listeners.forEach((listener) => listener());
}

export function useDark() {
  return useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
    isDark,
    () => false,
  );
}
