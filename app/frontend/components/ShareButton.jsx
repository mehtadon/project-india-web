import { useEffect, useState } from "react";
import Button from "./Button";
import Toast from "./Toast";
import { t } from "../lib/i18n";

// Opens the phone's share menu, or copies the link where there isn't one.
export default function ShareButton({ title, variant = "quiet", size = "s" }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 4000);
    return () => clearTimeout(timer);
  }, [copied]);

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

  return (
    <>
      <Button variant={variant} size={size} icon="share" onClick={share}>{t("common.share")}</Button>
      {copied && <Toast>{t("common.copied")}</Toast>}
    </>
  );
}
