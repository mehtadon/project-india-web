import { Link } from "@inertiajs/react";
import Brand from "./Brand";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { SOCIAL_LINKS } from "../config";
import { t } from "../lib/i18n";

const link = "text-fg-2 no-underline hover:text-fg hover:underline hover:underline-offset-3";
const LINKS = [["/#plan", "nav.plan"], ["/shift-your-vote", "nav.shift"], ["/thoughts", "nav.thoughts"], ["/privacy", "site.privacy"], ["/get-help", "site.help"]];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line pt-10 pb-12 text-[15px] leading-6 text-fg-2">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 sm:px-8 lg:px-14">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="flex max-w-[420px] flex-col gap-3">
            <Brand />
            <p>{t("site.tagline")}</p>
          </div>
          <nav aria-label={t("site.footer")} className="flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map(([path, label]) => <Link key={path} href={path} className={link}>{t(label)}</Link>)}
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="type-caption text-fg-3">{t("site.helpline")}</p>
            <ul className="flex gap-1">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="grid size-10 place-items-center rounded-full text-fg-3 hover:bg-muted hover:text-fg">
                    <Icon name={social.label} size="s" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ThemeToggle variant="switch" />
        </div>
      </div>
    </footer>
  );
}
