import { useEffect, useState } from "react";
import { router, usePage } from "@inertiajs/react";
import Button from "./Button";
import Footer from "./Footer";
import Header from "./Header";
import Icon from "./Icon";
import Toast from "./Toast";
import { t } from "../lib/i18n";

// Asks people who haven't verified their email to do it.
function VerifyBanner() {
  const [sending, setSending] = useState(false);
  const resend = () => router.post("/verifications", {}, { preserveScroll: true, onStart: () => setSending(true), onFinish: () => setSending(false) });

  return (
    <div className="border-b border-ink-line bg-ink-soft text-[15px] leading-[22px]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-4 gap-y-3 px-5 py-3 sm:px-8 lg:px-14">
        <p className="flex min-w-0 flex-1 basis-64 items-start gap-3 text-fg">
          <Icon name="mail" className="mt-px text-ink-text" />
          {t("auth.verifyBanner")}
        </p>
        <Button variant="secondary" size="s" busy={sending} disabled={sending} onClick={resend}>{t("auth.resend")}</Button>
      </div>
    </div>
  );
}

// What the server says after a change: "notice" fades after a while, "alert" stays until it's closed.
function Flash({ flash }) {
  const [closed, setClosed] = useState(null);
  const message = flash?.alert || flash?.notice;

  useEffect(() => {
    if (!flash?.notice || flash.alert) return;
    const timer = setTimeout(() => setClosed(flash), 7000);
    return () => clearTimeout(timer);
  }, [flash]);

  if (!message || closed === flash) return null;
  return (
    <Toast tone={flash.alert ? "danger" : "plain"} icon={flash.alert ? "alert" : "check"} onClose={() => setClosed(flash)}>
      {message}
    </Toast>
  );
}

export default function Layout({ children }) {
  const { currentUser, flash, pageTitle } = usePage().props;

  useEffect(() => {
    document.title = pageTitle && pageTitle !== t("site.name") ? `${pageTitle} | ${t("site.name")}` : t("site.name");
  }, [pageTitle]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-50 rounded-full bg-ink px-5 py-3 font-semibold text-on-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">{t("site.skip")}</a>
      <Header />
      {currentUser && !currentUser.verified && <VerifyBanner />}
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      <Flash flash={flash} />
    </div>
  );
}
