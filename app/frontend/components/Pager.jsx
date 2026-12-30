import Button from "./Button";
import { t } from "../lib/i18n";

// Previous and next pages of a list. `path` is the page the list is on.
export default function Pager({ pages, path, label }) {
  if (!pages || (pages.page === 1 && !pages.next)) return null;
  const join = path.includes("?") ? "&" : "?";

  return (
    <nav aria-label={label || t("common.pages")} className="flex justify-between gap-3">
      {pages.page > 1 ? <Button to={`${path}${join}page=${pages.page - 1}`} variant="secondary" size="s" icon="arrow-left">{t("common.previous")}</Button> : <span />}
      {pages.next && <Button to={`${path}${join}page=${pages.next}`} variant="secondary" size="s" iconEnd="arrow-right">{t("common.next")}</Button>}
    </nav>
  );
}
