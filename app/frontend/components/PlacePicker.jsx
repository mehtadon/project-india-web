import { useEffect, useState } from "react";
import Field, { FieldError } from "./Field";
import TextButton from "./TextButton";
import { t } from "../lib/i18n";

// Empty values for the form fields this picker controls.
export const NO_PLACE = { state_id: "", city_id: "", city_name: "", area_id: "", area_name: "" };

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

// A list to choose from, or a text box when there's no list, or the place isn't in it and `canType` allows that.
function Level({ label, typeLabel, options, id, name, onChange, canType = true }) {
  const [typing, setTyping] = useState(false);
  if (!options) return <Field as="select" label={label} disabled value=""><option value="">{t("place.choose")}</option></Field>;

  if (typing || options.length === 0) {
    const back = options.length > 0 && <TextButton onClick={() => { setTyping(false); onChange({ id: "", name: "" }); }}>{t("place.backToList")}</TextButton>;
    return <Field label={typeLabel} labelAction={back} value={name} maxLength={100} required onChange={(e) => onChange({ id: "", name: e.target.value })} />;
  }

  const notListed = canType && <TextButton onClick={() => { setTyping(true); onChange({ id: "", name: "" }); }}>{t("place.notListed")}</TextButton>;
  return (
    <Field as="select" label={label} labelAction={notListed} value={id} required onChange={(e) => onChange({ id: e.target.value, name: "" })}>
      <option value="">{t("place.choose")}</option>
      {options.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}
    </Field>
  );
}

// Choosing state, city and area. A city that isn't listed can be typed, and so can an area in a city
// that has no areas listed yet. Where a city's wards are listed, people choose one of them.
// Calls `onChange` with only the fields that changed. `columns` puts the three side by side on wider screens.
export default function PlacePicker({ value, onChange, error, columns = false }) {
  const states = useOptions("", true);
  const cities = useOptions(value.state_id, Boolean(value.state_id));
  const knownAreas = useOptions(value.city_id, Boolean(value.city_id));
  // A city that was just typed has no areas to list yet.
  const areas = value.city_name ? [] : knownAreas;
  const disabled = (text) => <Field as="select" label={text} disabled value=""><option value="">{t("place.choose")}</option></Field>;

  return (
    <div className="flex flex-col gap-4">
      <div className={`grid gap-4 ${columns ? "sm:grid-cols-3 sm:gap-3" : ""}`}>
        <Field as="select" label={t("place.state")} value={value.state_id} required onChange={(e) => onChange({ ...NO_PLACE, state_id: e.target.value })}>
          <option value="">{t("place.choose")}</option>
          {(states || []).map((state) => <option key={state.id} value={state.id}>{state.name}</option>)}
        </Field>
        {value.state_id ? (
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
        ) : columns && disabled(t("place.city"))}
        {value.city_id || value.city_name ? (
          <Level
            key={`area-${value.city_id}`}
            label={t("place.area")}
            typeLabel={t("place.typeArea")}
            options={areas}
            canType={false}
            id={value.area_id}
            name={value.area_name}
            onChange={({ id, name }) => onChange({ area_id: id, area_name: name })}
          />
        ) : columns && disabled(t("place.area"))}
      </div>
      <FieldError>{error}</FieldError>
    </div>
  );
}
