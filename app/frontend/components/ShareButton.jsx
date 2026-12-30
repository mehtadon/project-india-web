import { useState } from "react";
import Button from "./Button";
import { t } from "../lib/i18n";

// Opens the phone's share menu, or copies the link where there isn't one.
export default function ShareButton({ title }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {
      // The person closed the share menu.
    }
  }

  return <Button variant="secondary" onClick={share}><span aria-live="polite">{copied ? t("common.copied") : t("common.share")}</span></Button>;
}
