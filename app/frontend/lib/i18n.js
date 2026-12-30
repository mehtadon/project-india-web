import { createElement, Fragment } from "react";
import en from "../locales/en.json";

// Looks up text by its path, e.g. t("home.title"), and fills in {placeholders}.
// Text with "one" and "other" versions is picked by `count`.
export function t(path, values = {}) {
  let text = path.split(".").reduce((node, key) => node?.[key], en);
  if (text?.other && "count" in values) text = values.count === 1 ? text.one : text.other;
  if (text === undefined) throw new Error(`Missing text: ${path}`);
  if (typeof text !== "string") return text;
  return text.replace(/\{(\w+)\}/g, (_, name) => (typeof values[name] === "number" ? formatNumber(values[name]) : values[name]));
}

// Numbers in the Indian way: 1,204 and 1,23,456.
export function formatNumber(value) {
  return value.toLocaleString("en-IN");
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

// "Today", "Yesterday" or the date, for recent posts.
export function formatDay(value) {
  const day = (date) => date.toLocaleDateString("en-CA");
  const date = new Date(value);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (day(date) === day(new Date())) return t("common.today");
  if (day(date) === day(yesterday)) return t("common.yesterday");
  return formatDate(value);
}

const INDIA = { timeZone: "Asia/Kolkata" };
const part = (value, options) => new Date(value).toLocaleString("en-IN", { ...INDIA, ...options });

// The month and day of an event, for its date block: ["Jan", "10"].
export function eventDay(value) {
  return [part(value, { month: "short" }), part(value, { day: "numeric" })];
}

// When an event happens: "Saturday · 7:00 to 10:00 am", or with `long` "Saturday 10 January · 7:00 to 10:00 am".
// An event that ends on another day gives both days.
export function eventTime(startsAt, endsAt, { long = false } = {}) {
  const dayOf = (value) => part(value, long ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "long" }).replace(",", "");
  const time = (value) => part(value, { hour: "numeric", minute: "2-digit" });
  const sameDay = part(startsAt, { dateStyle: "short" }) === part(endsAt, { dateStyle: "short" });
  if (!sameDay) return t("events.fromTo", { start: `${dayOf(startsAt)} · ${time(startsAt)}`, end: `${part(endsAt, { weekday: "long", day: "numeric", month: "long" }).replace(",", "")} · ${time(endsAt)}` });

  let start = time(startsAt);
  const end = time(endsAt);
  const half = (text) => text.split(/\s/).pop();
  if (half(start) === half(end)) start = start.replace(/\s\S+$/, "");
  return `${dayOf(startsAt)} · ${t("events.fromTo", { start, end })}`;
}

// Like t(), for text with a link or other element in it: t("x", { link: <TextLink … /> }).
// Returns a list of strings and elements to put inside an element.
export function tParts(path, values = {}) {
  const text = t(path, Object.fromEntries(Object.entries(values).map(([name, value]) => [name, typeof value === "object" ? `{${name}}` : value])));
  return text.split(/(\{\w+\})/).filter(Boolean).map((part, i) => {
    const name = part.match(/^\{(\w+)\}$/)?.[1];
    return name && name in values ? createElement(Fragment, { key: i }, values[name]) : part;
  });
}
