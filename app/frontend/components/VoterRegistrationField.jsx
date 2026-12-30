import { ChoiceGroup } from "./Choice";
import { t } from "../lib/i18n";

// Asks whether someone is registered to vote where they live, never who they vote for.
// `onChange` gets the chosen value. `columns={3}` puts the answers side by side on wider screens.
export default function VoterRegistrationField({ value, onChange, error, required, columns = 1, hint = true }) {
  const options = Object.entries(t("registration.options")).map(([option, label]) => ({ value: option, label }));
  return (
    <ChoiceGroup
      legend={t("registration.question")} hint={hint ? t("registration.hint") : undefined} name="voter_registration"
      value={value} onChange={onChange} options={options} columns={columns} error={error} required={required}
    />
  );
}
