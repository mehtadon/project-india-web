import Text from "./Text";
import TextLink from "./TextLink";
import { t } from "../lib/i18n";

export function candidateDetails(candidate) {
  return [candidate.party || t("candidates.independent"), candidate.status !== "approved" && t(`candidates.status.${candidate.status}`)].filter(Boolean).join(" · ");
}

// Every candidate is shown the same way: name, then party or "Independent", then status.
export default function CandidateName({ candidate }) {
  return (
    <div>
      <TextLink to={`/candidates/${candidate.id}`} strong>{candidate.name}</TextLink>
      <Text tone="muted" size="small">{candidateDetails(candidate)}</Text>
    </div>
  );
}
