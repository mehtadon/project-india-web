import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import ThemeToggle from "./ThemeToggle";
import { NAV_LINKS } from "../config";
import { t } from "../lib/i18n";

const linkClass = "py-2 hover:text-gray-900 dark:hover:text-gray-100";

function NavLinks({ user }) {
  return (
    <>
      {NAV_LINKS.map((link) => (
        <Link key={link.path} href={link.path} className={linkClass}>{t(link.label)}</Link>
      ))}
      {user?.admin && <Link href="/admin" className={linkClass}>{t("nav.admin")}</Link>}
      {user ? (
        <>
          <Link href="/account" className={linkClass}>{t("nav.account")}</Link>
          <Link href="/sign-in" method="delete" as="button" className={`${linkClass} text-left`}>{t("nav.signOut")}</Link>
        </>
      ) : (
        <>
          <Link href="/sign-in" className={linkClass}>{t("nav.signIn")}</Link>
          <Link href="/sign-up" className="rounded-md border border-gray-300 px-3 py-2 text-center text-gray-900 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800">
            {t("nav.signUp")}
          </Link>
        </>
      )}
      <span><ThemeToggle /></span>
    </>
  );
}

export default function Header() {
  const { currentUser } = usePage().props;
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <nav className="mx-auto max-w-5xl px-4 py-3 text-sm text-gray-600 sm:px-6 dark:text-gray-400">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" className="text-lg font-semibold tracking-tight text-gray-900 dark:text-gray-100">
            {t("site.name")}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="min-h-11 rounded-md border border-gray-300 px-3 text-gray-900 lg:hidden dark:border-gray-700 dark:text-gray-100"
          >
            {open ? t("nav.close") : t("nav.menu")}
          </button>
          <div className="hidden items-center gap-5 lg:flex"><NavLinks user={currentUser} /></div>
        </div>
        {open && (
          <div id="menu" onClick={(event) => event.target.closest("a, button:not([aria-label])") && setOpen(false)} className="flex flex-col gap-1 pt-3 pb-2 text-base lg:hidden">
            <NavLinks user={currentUser} />
          </div>
        )}
      </nav>
    </header>
  );
}
