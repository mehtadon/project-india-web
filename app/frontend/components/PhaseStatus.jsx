import { PhaseBadge } from "./Badge";
import Track from "./Track";
import { formatDate, t } from "../lib/i18n";

export const TRACK = ["open", "taken_up", "filed", "in_progress", "done"];

// The last phase on the way to Done that an idea reached. `steps` are newest first.
export function reachedPhase(idea, steps) {
  return [idea.phase, ...steps.map((step) => step.phase)].find((phase) => TRACK.includes(phase)) || "open";
}

// Where an idea has got to: five segments from Open to Done.
// Stuck and Declined don't fill the track: they show as a badge beside it.
export default function PhaseStatus({ idea, steps }) {
  const reached = TRACK.indexOf(reachedPhase(idea, steps));
  const offTrack = !TRACK.includes(idea.phase);

  return (
    <div className="flex flex-col gap-3">
      <p className="sr-only">{t("story.phase", { phase: t(`phases.${idea.phase}`) })}</p>
      {offTrack && (
        <div className="flex flex-wrap items-center gap-3">
          <PhaseBadge phase={idea.phase} />
          {steps[0] && <span className="type-small text-fg-3">{t("story.since", { date: formatDate(steps[0].happenedOn) })}</span>}
        </div>
      )}
      <Track on={TRACK.map((_, i) => i <= reached)} labels={TRACK.map((phase) => t(`phasesShort.${phase}`))} current={reached} />
    </div>
  );
}
