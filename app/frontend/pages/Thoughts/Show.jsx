import { Link } from "@inertiajs/react";
import MarkdownRenderer from "../../components/MarkdownRenderer";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import ShareButton from "../../components/ShareButton";
import { formatDate, t } from "../../lib/i18n";

export default function ThoughtShow({ thought }) {
  return (
    <PageContainer>
      <Link href="/thoughts" className="mb-6 inline-block text-sm text-gray-600 underline dark:text-gray-400">{t("thoughts.back")}</Link>
      {thought.image && <img src={thought.image} alt="" className="mb-8 w-full rounded-lg" />}
      <PageHeader title={thought.title} subtitle={formatDate(thought.date)} />
      <MarkdownRenderer content={thought.content} />
      <div className="mt-8"><ShareButton title={thought.title} /></div>
    </PageContainer>
  );
}
