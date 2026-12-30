import { useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import Header from "./Header";
import Footer from "./Footer";
import TextButton from "./TextButton";
import { t } from "../lib/i18n";

export default function Layout({ children }) {
  const { currentUser, flash, pageTitle } = usePage().props;
  const message = flash?.alert || flash?.notice;

  useEffect(() => {
    document.title = pageTitle && pageTitle !== t("site.name") ? `${pageTitle} | ${t("site.name")}` : t("site.name");
  }, [pageTitle]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {currentUser && !currentUser.verified && (
        <div className="border-b border-gray-200 bg-gray-50 px-4 py-2 text-center text-sm text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
          {t("auth.verifyBanner")}{" "}
          <TextButton onClick={() => router.post("/verifications")}>{t("auth.resend")}</TextButton>
        </div>
      )}
      <div role="status">
        {message && (
          <p className="bg-gray-900 px-4 py-3 text-center text-sm text-white dark:bg-gray-100 dark:text-gray-900">{message}</p>
        )}
      </div>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
