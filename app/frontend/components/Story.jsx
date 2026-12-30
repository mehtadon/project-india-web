import { Pie } from "./Icon";
import Icon from "./Icon";
import Photo from "./Photo";
import { PhaseBadge } from "./Badge";
import { formatDate, t } from "../lib/i18n";

const PIES = { open: "empty", taken_up: "quarter", filed: "half", in_progress: "most", done: "tick", stuck: "pause", declined: "cross" };

function Dot({ phase, now }) {
  return (
    <span className={`relative z-10 grid size-7 place-items-center rounded-full border-2 ${now ? "border-ink bg-page text-ink-text shadow-[0_0_0_4px_var(--ink-ring)]" : "border-ink bg-ink text-on-ink"}`}>
      {now ? <Pie shape={PIES[phase]} /> : <Icon name="check" size="xs" />}
    </span>
  );
}

function Item({ phase, date, now, children }) {
  return (
    <li className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-4 pb-8 before:absolute before:top-[30px] before:bottom-0.5 before:left-[13px] before:w-0.5 before:rounded-full before:bg-line last:pb-0 last:before:hidden">
      <Dot phase={phase} now={now} />
      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h3 className="type-h4">{t(`phases.${phase}`)}</h3>
          <span className="type-small text-fg-3">{now ? t("story.since", { date }) : date}</span>
        </div>
        {children}
      </div>
    </li>
  );
}

// What has happened to an idea, from when it was posted to now.
// `steps` come newest first. `extra` adds something to each step, for the people working on it.
export default function Story({ idea, steps, extra }) {
  const oldestFirst = [...steps].reverse();
  return (
    <ol className="flex flex-col">
      <Item phase="open" date={formatDate(idea.createdAt)} now={steps.length === 0}>
        <p className="type-small text-fg-2">{t("story.posted", { name: idea.author || t("common.someone") })}</p>
      </Item>
      {oldestFirst.map((step, i) => (
        <Item key={step.id} phase={step.phase} date={formatDate(step.happenedOn)} now={i === oldestFirst.length - 1}>
          {step.author && <p className="type-small text-fg-2">{step.author}</p>}
          {(step.office || step.referenceNumber) && (
            <dl className="flex flex-col gap-1 type-small">
              {step.office && <div className="flex flex-wrap gap-x-2"><dt className="text-fg-3">{t("story.officeLabel")}</dt><dd>{step.office}</dd></div>}
              {step.referenceNumber && <div className="flex flex-wrap gap-x-2"><dt className="text-fg-3">{t("story.referenceLabel")}</dt><dd className="font-semibold tabular-nums">{step.referenceNumber}</dd></div>}
            </dl>
          )}
          {step.story && <p className="break-words whitespace-pre-line">{step.story}</p>}
          {step.photo && <Photo src={step.photo} alt={t("story.photoAlt", { phase: t(`phases.${step.phase}`), title: idea.title })} ratio="photo" className="max-w-[320px]" />}
          {extra?.(step)}
        </Item>
      ))}
    </ol>
  );
}

// The story in short, newest first, for the side of the page where people update it.
export function StorySummary({ steps, extra }) {
  return (
    <ol className="flex flex-col">
      {steps.map((step) => (
        <li key={step.id} className="flex flex-col gap-2 border-t border-line py-3.5 first:border-t-0 first:pt-0 last:pb-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <PhaseBadge phase={step.phase} />
            <span className="type-small text-fg-3">{formatDate(step.happenedOn)}</span>
          </div>
          {extra?.(step)}
        </li>
      ))}
    </ol>
  );
}
