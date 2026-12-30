import Icon from "./Icon";
import Text from "./Text";
import TextLink from "./TextLink";
import { SOCIAL_LINKS } from "../config";
import { t } from "../lib/i18n";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-5xl px-4 py-8 text-center sm:px-6">
        <div className="mb-4 flex justify-center gap-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            >
              <Icon name={link.label} />
            </a>
          ))}
        </div>
        <Text tone="muted" size="small">{t("site.tagline")}</Text>
        <Text as="div" tone="muted" size="small" className="mt-2 flex justify-center gap-4">
          <TextLink to="/get-help">{t("site.help")}</TextLink>
          <TextLink to="/privacy">{t("site.privacy")}</TextLink>
        </Text>
      </div>
    </footer>
  );
}
