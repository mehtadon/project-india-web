import Actions from "./Actions";
import Button from "./Button";
import { t } from "../lib/i18n";

// Previous and next buttons for a list. `path` is the page the list is on.
export default function Pager({ pages, path }) {
  if (pages.page === 1 && !pages.next) return null;

  return (
    <Actions className="mt-6">
      {pages.page > 1 && <Button to={`${path}?page=${pages.page - 1}`} variant="secondary">{t("common.previous")}</Button>}
      {pages.next && <Button to={`${path}?page=${pages.next}`} variant="secondary">{t("common.next")}</Button>}
    </Actions>
  );
}
