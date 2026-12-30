import en from "../locales/en.json";

// Looks up text by its path, e.g. t("home.title"), and fills in {placeholders}.
// Text with "one" and "other" versions is picked by `count`.
export function t(path, values = {}) {
  let text = path.split(".").reduce((node, key) => node?.[key], en);
  if (text?.other && "count" in values) text = values.count === 1 ? text.one : text.other;
  if (text === undefined) throw new Error(`Missing text: ${path}`);
  if (typeof text !== "string") return text;
  return text.replace(/\{(\w+)\}/g, (_, name) => values[name]);
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

// Events happen in India, so their times are always shown in Indian time.
export function formatDateTime(value) {
  return new Date(value).toLocaleString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
}

export function formatTime(value) {
  return new Date(value).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
}
