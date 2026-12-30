import Icon, { Pie } from "./Icon";
import { InkBar } from "./Brand";
import { t } from "../lib/i18n";

const tones = {
  plain: "bg-muted text-fg-2",
  ink: "bg-ink-soft text-ink-text",
  solid: "bg-ink text-on-ink",
  line: "bg-transparent text-fg-2 shadow-[inset_0_0_0_1px_var(--line-strong)]",
  off: "bg-transparent text-fg-3 shadow-[inset_0_0_0_1px_var(--line-strong)]",
  dash: "bg-transparent text-fg-3 outline-1 -outline-offset-1 outline-dashed outline-line-input",
  caution: "bg-caution-soft text-caution",
  danger: "bg-danger-soft text-danger",
};
const sizes = { m: "h-6 px-2.5 text-[13px]", l: "h-7 px-3 text-sm" };

// A short label. `icon` is a line icon, `pie` a phase shape, `mark` the ink bar of "your area".
export default function Badge({ tone = "plain", size = "m", icon, pie, mark = false, className = "", children }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-full leading-4 font-semibold whitespace-nowrap ${tones[tone]} ${sizes[size]} ${className}`}>
      {mark && <InkBar small />}
      {icon && <Icon name={icon} size="xs" />}
      {pie && <Pie shape={pie} />}
      {children}
    </span>
  );
}

// Each status gets a shape and a look, so it's never told by colour alone.
const PHASES = {
  open: ["empty", "line"], taken_up: ["quarter", "plain"], filed: ["half", "plain"], in_progress: ["most", "plain"],
  done: ["tick", "solid"], stuck: ["pause", "caution"], declined: ["cross", "off"],
};
const PROGRESS = { not_started: ["empty", "line"], in_progress: ["most", "plain"], done: ["tick", "solid"], stuck: ["pause", "caution"] };
const STANCES = { yes: ["tick", "solid"], partly: ["half", "plain"], no: ["cross", "line"] };

// Where an idea has got to.
export function PhaseBadge({ phase, size }) {
  const [pie, tone] = PHASES[phase];
  return <Badge pie={pie} tone={tone} size={size}>{t(`phases.${phase}`)}</Badge>;
}

// How far a point of the manifesto has come.
export function ProgressBadge({ progress, size, children }) {
  const [pie, tone] = PROGRESS[progress];
  return <Badge pie={pie} tone={tone} size={size}>{children || t(`progress.${progress}`)}</Badge>;
}

// A candidate's answer to a point, or that they haven't answered.
export function StanceBadge({ stance }) {
  if (!stance) return <Badge tone="dash">{t("candidates.noAnswer")}</Badge>;
  const [pie, tone] = STANCES[stance];
  return <Badge pie={pie} tone={tone}>{t(`stances.${stance}`)}</Badge>;
}
