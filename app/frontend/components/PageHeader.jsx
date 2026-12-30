import ArrowLink from "./ArrowLink";
import Crumbs from "./Crumbs";
import Heading from "./Heading";
import Text from "./Text";
import { t } from "../lib/i18n";

// The top of a page: where it sits, its title and a line about it.
// `back` is { to, label } for the page the reader came from, `crumbs` the place path (see Crumbs).
// `eyebrow` goes above the title in small capitals. `size` is "page" or "display" for the biggest titles.
// `action` sits at the end of the title's line, and `children` go under the lead.
export default function PageHeader({ title, lead, back, crumbs, eyebrow, size = "page", level = 1, action, className = "", children }) {
  return (
    <header className={`flex flex-col ${size === "display" ? "gap-5" : "gap-4"} ${className}`}>
      {back && <ArrowLink to={back.to} back muted small className="self-start">{back.label}</ArrowLink>}
      {crumbs && <Crumbs items={crumbs} label={t("common.where")} />}
      {eyebrow && <Text size="over" tone="ink">{eyebrow}</Text>}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <Heading level={level} size={size} className="min-w-0 max-w-[860px]">{title}</Heading>
        {action}
      </div>
      {lead && <Text size="lead" tone="soft" className="max-w-[36em]">{lead}</Text>}
      {children}
    </header>
  );
}
