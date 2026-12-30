import { useEffect, useState } from "react";
import Field, { FieldError } from "./Field";
import TextButton from "./TextButton";
import { t } from "../lib/i18n";

// Empty values for the form fields this picker controls.
export const NO_PLACE = { state_id: "", city_id: "", city_name: "", area_id: "", area_name: "" };

const NOT_LISTED = "not-listed";

// The places inside a parent. `null` while loading.
function useOptions(parentId, enabled) {
  const [loaded, setLoaded] = useState({ key: null, options: null });
  const key = enabled ? `${parentId}` : null;

  useEffect(() => {
    if (key === null) return;
    let current = true;
    fetch(`/places/options?parent_id=${key}`)
      .then((response) => (response.ok ? response.json() : []))
      .catch(() => [])
      .then((options) => current && setLoaded({ key, options }));
    return () => { current = false; };
  }, [key]);

  return loaded.key === key ? loaded.options : null;
}

// A list to choose from, or a text box when the place isn't in it.
function Level({ label, typeLabel, options, id, name, onChange }) {
  const [typing, setTyping] = useState(false);
  if (!options) return null;

  if (typing || options.length === 0) {
    return (
      <div>
        <Field label={typeLabel} value={name} maxLength={100} required onChange={(e) => onChange({ id: "", name: e.target.value })} />
        {options.length > 0 && (
          <TextButton onClick={() => { setTyping(false); onChange({ id: "", name: "" }); }}>{t("place.backToList")}</TextButton>
        )}
      </div>
    );
  }

  return (
    <Field
      as="select"
      label={label}
      value={id}
      required
      onChange={(e) => {
        const notListed = e.target.value === NOT_LISTED;
        setTyping(notListed);
        onChange({ id: notListed ? "" : e.target.value, name: "" });
      }}
    >
      <option value="">{t("place.choose")}</option>
      {options.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}
      <option value={NOT_LISTED}>{t("place.notListed")}</option>
    </Field>
  );
}

// Calls `onChange` with only the fields that changed.
export default function PlacePicker({ value, onChange, error }) {
  const states = useOptions("", true);
  const cities = useOptions(value.state_id, Boolean(value.state_id));
  const knownAreas = useOptions(value.city_id, Boolean(value.city_id));
  // A city that was just typed has no areas to list yet.
  const areas = value.city_name ? [] : knownAreas;

  return (
    <div className="space-y-4">
      <Field as="select" label={t("place.state")} value={value.state_id} required onChange={(e) => onChange({ ...NO_PLACE, state_id: e.target.value })}>
        <option value="">{t("place.choose")}</option>
        {(states || []).map((state) => <option key={state.id} value={state.id}>{state.name}</option>)}
      </Field>
      {value.state_id && (
        <Level
          key={`city-${value.state_id}`}
          label={t("place.city")}
          typeLabel={t("place.typeCity")}
          options={cities}
          id={value.city_id}
          name={value.city_name}
          onChange={({ id, name }) => {
            const stillTyping = name && value.city_name;
            onChange({ city_id: id, city_name: name, ...(stillTyping ? {} : { area_id: "", area_name: "" }) });
          }}
        />
      )}
      {(value.city_id || value.city_name) && (
        <Level
          key={`area-${value.city_id}`}
          label={t("place.area")}
          typeLabel={t("place.typeArea")}
          options={areas}
          id={value.area_id}
          name={value.area_name}
          onChange={({ id, name }) => onChange({ area_id: id, area_name: name })}
        />
      )}
      <FieldError>{error}</FieldError>
    </div>
  );
}
