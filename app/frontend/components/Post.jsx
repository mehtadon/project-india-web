import { router, usePage } from "@inertiajs/react";
import Text from "./Text";
import TextButton from "./TextButton";
import { formatDate, t } from "../lib/i18n";

const deletePaths = { idea: "/ideas", comment: "/comments", question: "/questions", progress_update: "/updates" };

// Your own posts can be deleted, other people's can be reported.
export function PostActions({ item, type }) {
  const { currentUser } = usePage().props;
  if (!currentUser) return null;

  if (item.mine) {
    if (!deletePaths[type]) return null;
    const url = `${deletePaths[type]}/${item.id}`;
    return <TextButton onClick={() => window.confirm(t("ideas.confirmDelete")) && router.delete(url, { preserveScroll: true })}>{t("common.delete")}</TextButton>;
  }
  return (
    <TextButton onClick={() => window.confirm(t("ideas.confirmReport")) && router.post("/reports", { type, id: item.id }, { preserveScroll: true })}>
      {t("common.report")}
    </TextButton>
  );
}

// Who wrote something and when, any extra details, and what the reader can do with it.
export function PostFooter({ item, type, children }) {
  return (
    <Text as="div" tone="muted" size="small" className="flex flex-wrap items-center gap-x-4">
      <span>{t("ideas.by", { name: item.author, date: formatDate(item.createdAt) })}</span>
      {children}
      <PostActions item={item} type={type} />
    </Text>
  );
}
