import { useRef, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import Avatar from "./Avatar";
import Brand, { InkBar } from "./Brand";
import Button from "./Button";
import { useModal } from "./Confirm";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { NAV_LINKS } from "../config";
import { t } from "../lib/i18n";

// The section of the site a page belongs to, for the gray pill in the header.
function sectionOf(url) {
  const path = url.split("?")[0];
  if (path.startsWith("/shift-your-vote") || path.startsWith("/get-help")) return "/shift-your-vote";
  if (path.startsWith("/events") || /^\/places\/\d+\/events/.test(path)) return "/events";
  if (path.startsWith("/ideas") || /^\/places\/\d+$/.test(path)) return "/ideas";
  if (path.startsWith("/thoughts")) return "/thoughts";
  return null;
}

const pill = "inline-flex h-10 items-center rounded-full px-3 type-small leading-5 font-medium text-fg-2 no-underline hover:bg-muted hover:text-fg aria-[current]:bg-muted aria-[current]:font-semibold aria-[current]:text-fg";

function AreaChip({ place, className = "" }) {
  return (
    <Link href={`/places/${place.id}`} className={`inline-flex h-10 max-w-56 items-center gap-2 rounded-full border border-line-strong pr-3.5 pl-3 type-small leading-5 font-semibold text-fg no-underline hover:border-line-input ${className}`}>
      <InkBar />
      <span className="truncate">{place.name}</span>
    </Link>
  );
}

// The menu on phones and tablets: big rows, then the account, then the theme.
function MenuSheet({ user, current, onClose }) {
  const close = useRef(null);
  const dialog = useModal(() => close.current.focus());
  const links = [...NAV_LINKS, ...(user?.admin ? [{ label: "nav.admin", path: "/admin" }] : [])];

  return (
    <dialog
      ref={dialog} aria-label={t("nav.menu")}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => (event.target === dialog.current || event.target.closest("a")) && onClose()}
      className="m-0 max-h-dvh w-full max-w-none overflow-y-auto border-b border-line bg-page text-fg shadow-2 backdrop:bg-scrim lg:hidden"
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Brand />
        <Button ref={close} variant="secondary" size="s" label={t("nav.close")} icon="x" onClick={onClose} />
      </div>
      <div className="mx-auto max-w-[1200px] px-5 pb-6 sm:px-8">
        <nav aria-label={t("nav.main")}>
          <ul>
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  href={link.path} aria-current={link.path === current ? "page" : undefined}
                  className="flex h-14 items-center justify-between border-b border-line font-display text-[22px] leading-7 font-semibold text-fg no-underline aria-[current]:text-ink-text"
                >
                  {t(link.label)}
                  <Icon name="chevron-right" className="text-fg-3" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 pt-6">
          {user ? (
            <>
              <AreaChip place={user.place} className="self-start" />
              <Button to="/account" variant="secondary" block icon="user">{t("nav.account")}</Button>
              <Button to="/sign-in" method="delete" variant="quiet" block>{t("nav.signOut")}</Button>
            </>
          ) : (
            <>
              <Button to="/sign-in" variant="secondary" block>{t("nav.signIn")}</Button>
              <Button to="/sign-up" block>{t("nav.signUp")}</Button>
            </>
          )}
        </div>
        <div className="flex items-center justify-between gap-3 pt-6">
          <span className="type-label text-fg-2">{t("nav.theme")}</span>
          <ThemeToggle variant="switch" />
        </div>
      </div>
    </dialog>
  );
}

export default function Header() {
  const page = usePage();
  const { currentUser } = page.props;
  const [open, setOpen] = useState(false);
  const current = sectionOf(page.url);

  return (
    <header className="border-b border-line bg-page">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-3 px-5 sm:gap-5 sm:px-8 lg:h-[72px] lg:gap-7 lg:px-14">
        <Brand />
        <nav aria-label={t("nav.main")} className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.filter((link) => link.label !== "nav.plan").map((link) => (
            <Link key={link.path} href={link.path} aria-current={link.path === current ? "page" : undefined} className={pill}>{t(link.label)}</Link>
          ))}
          {currentUser?.admin && <Link href="/admin" aria-current={page.url.startsWith("/admin") ? "page" : undefined} className={pill}>{t("nav.admin")}</Link>}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle className="max-lg:hidden" />
          {currentUser ? (
            <>
              <AreaChip place={currentUser.place} className="max-sm:hidden" />
              <Link href="/account" aria-label={t("nav.account")} className="rounded-full no-underline">
                <Avatar name={currentUser.name} size="m" you />
              </Link>
            </>
          ) : (
            <>
              <Button to="/sign-in" variant="quiet" size="s" className="max-lg:hidden">{t("nav.signIn")}</Button>
              {/* Below 360px it only fits in the menu. */}
              <Button to="/sign-up" size="s" className="max-[359px]:hidden">{t("nav.signUp")}</Button>
            </>
          )}
          <Button variant="secondary" size="s" label={t("nav.menu")} icon="menu" aria-expanded={open} onClick={() => setOpen(true)} className="lg:hidden" />
        </div>
      </div>
      {open && <MenuSheet user={currentUser} current={current} onClose={() => setOpen(false)} />}
    </header>
  );
}
