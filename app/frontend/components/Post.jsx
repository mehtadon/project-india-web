import { router, usePage } from "@inertiajs/react";
import Avatar from "./Avatar";
import ConfirmButton from "./Confirm";
import { formatDate, t } from "../lib/i18n";

const deletePaths = { idea: "/ideas", comment: "/comments", question: "/questions", progress_update: "/updates" };

// Your own posts can be deleted, other people's can be reported.
// An idea can only be deleted while nobody has taken it up.
export function PostActions({ item, type, className = "" }) {
  const { currentUser } = usePage().props;
  if (!currentUser) return null;

  if (item.mine) {
    if ((item.phase && item.phase !== "open") || !deletePaths[type]) return null;
    return (
      <ConfirmButton
        variant="dangerQuiet" size="s" icon="trash" className={className}
        question={t("ideas.confirmDelete")} confirm={t("common.delete")}
        onConfirm={() => router.delete(`${deletePaths[type]}/${item.id}`, { preserveScroll: true })}
      >
        {t("common.delete")}
      </ConfirmButton>
    );
  }
  return (
    <ConfirmButton
      variant="muted" size="s" icon="flag" tone="primary" className={className}
      question={t("ideas.confirmReport")} confirm={t("common.report")}
      onConfirm={() => router.post("/reports", { type, id: item.id }, { preserveScroll: true })}
    >
      {t("common.report")}
    </ConfirmButton>
  );
}

// Who wrote something and when, with their initials.
export function Byline({ name, date }) {
  const who = name || t("common.someone");
  return (
    <p className="flex items-center gap-2 type-small text-fg-3">
      <Avatar name={who} size="s" />
      {t("ideas.by", { name: who, date: formatDate(date) })}
    </p>
  );
}

// A comment, question or update: who wrote it and when, what they wrote, and what the reader can do with it.
// `badges` go under the text, and `children` under those, such as an answer.
export function Comment({ item, type, badges, children }) {
  const { currentUser } = usePage().props;
  const name = item.author || t("common.someone");
  return (
    <li className="grid grid-cols-[36px_minmax(0,1fr)] gap-3 border-t border-line py-5 last:border-b">
      <Avatar name={name} size="m" you={Boolean(currentUser) && item.mine} />
      <div className="flex min-w-0 flex-col items-start">
        <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 type-small">
          <span className="font-semibold">{name}</span>
          <span className="text-fg-3">{formatDate(item.createdAt)}</span>
        </p>
        <p className="mt-1 text-base leading-[26px] break-words whitespace-pre-line text-pretty">{item.body}</p>
        {badges && <div className="mt-2.5 flex flex-wrap items-center gap-3">{badges}</div>}
        {children}
        <div className="mt-1 -ml-3.5"><PostActions item={item} type={type} /></div>
      </div>
    </li>
  );
}

// Comments, questions or updates, oldest at the top.
export function CommentList({ children }) {
  return <ol>{children}</ol>;
}

// An answer, set apart from the text it replies to.
export function Reply({ name, date, children }) {
  return (
    <div className="mt-3 flex w-full flex-col gap-1 rounded-md bg-subtle px-3.5 py-3">
      <p className="flex flex-wrap items-baseline gap-x-2.5 type-small">
        <span className="font-semibold">{name}</span>
        {date && <span className="text-fg-3">{formatDate(date)}</span>}
      </p>
      <p className="text-base leading-[26px] break-words whitespace-pre-line">{children}</p>
    </div>
  );
}
