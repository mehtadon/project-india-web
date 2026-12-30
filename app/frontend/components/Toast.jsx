import Icon from "./Icon";
import { t } from "../lib/i18n";

// A short message about something the reader can't see happen, such as copying a link.
// It floats at the bottom of the screen. Errors stay until closed; anything else can be left to fade.
export default function Toast({ icon = "check", tone = "plain", onClose, children }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div role={tone === "danger" ? "alert" : "status"} className={`pointer-events-auto inline-flex max-w-full items-center gap-2.5 rounded-full py-3 pr-3 pl-5 type-small font-medium shadow-2 ${tone === "danger" ? "bg-danger text-on-danger" : "bg-inverse text-fg-inverse"}`}>
        <Icon name={icon} size="s" />
        <span className="min-w-0 break-words">{children}</span>
        {onClose && (
          <button type="button" onClick={onClose} aria-label={t("common.close")} className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-[color-mix(in_srgb,currentColor_15%,transparent)]">
            <Icon name="x" size="s" />
          </button>
        )}
      </div>
    </div>
  );
}
