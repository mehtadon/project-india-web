import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import Button from "../components/Button";
import { inputClass } from "../components/Field";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import TextButton from "../components/TextButton";
import { formatDate, t } from "../lib/i18n";

const stay = { preserveScroll: true };
const mutedClass = "text-sm text-gray-600 dark:text-gray-400";

function Section({ title, empty, items, children }) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
      {items.length === 0 ? <p className={mutedClass}>{empty}</p> : <ul className="space-y-4">{items.map(children)}</ul>}
    </section>
  );
}

function Card({ children }) {
  return <li className="space-y-3 rounded-lg border border-gray-200 p-4 dark:border-gray-800">{children}</li>;
}

function PlaceCard({ place }) {
  const [name, setName] = useState(place.name);
  const [target, setTarget] = useState("");

  return (
    <Card>
      <p className={mutedClass}>{t("admin.inside", { place: place.fullName })} · {t("admin.people", { count: place.peopleCount })}</p>
      <div className="flex gap-3">
        <input aria-label={t(`place.${place.kind}`)} className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
        <Button onClick={() => router.patch(`/admin/places/${place.id}`, { name }, stay)}>{t("admin.approve")}</Button>
      </div>
      {place.mergeOptions.length > 0 && (
        <div className="flex gap-3">
          <select aria-label={t("admin.mergeInto")} className={inputClass} value={target} onChange={(e) => setTarget(e.target.value)}>
            <option value="">{t("admin.mergeInto")}</option>
            {place.mergeOptions.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}
          </select>
          <Button variant="secondary" onClick={() => target && router.post(`/admin/places/${place.id}/merge`, { target_id: target }, stay)}>{t("admin.merge")}</Button>
        </div>
      )}
    </Card>
  );
}

function PostCard({ post, children }) {
  return (
    <Card>
      <p className="break-words whitespace-pre-line text-gray-900 dark:text-gray-100">{post.text}</p>
      <p className={mutedClass}>
        {post.author} {post.reports && `· ${t("admin.reports", { count: post.reports })}`} · <Link href={`/ideas/${post.ideaId}`} className="underline">{t("admin.open")}</Link>
      </p>
      <div className="flex gap-3">{children}</div>
    </Card>
  );
}

const moderate = (post, decision) => router.post("/admin/moderations", { type: post.type, id: post.id, decision }, stay);

export default function Admin({ counts, places, reported, hidden, helpRequests }) {
  return (
    <PageContainer>
      <PageHeader title={t("admin.title")} subtitle={t("admin.counts", counts)} />

      <Section title={t("admin.help")} empty={t("admin.noHelp")} items={helpRequests}>
        {(request) => (
          <Card key={request.id}>
            <p className="text-gray-900 dark:text-gray-100"><strong>{request.name}</strong> · {request.contact}</p>
            <p className={mutedClass}>{t(`help.topics.${request.topic}`)} · {request.location} · {formatDate(request.createdAt)}</p>
            {request.message && <p className="break-words whitespace-pre-line text-gray-700 dark:text-gray-300">{request.message}</p>}
            <div className="flex items-center gap-4">
              <select aria-label={t("admin.help")} className={`${inputClass} max-w-40`} value={request.status} onChange={(e) => router.patch(`/admin/help_requests/${request.id}`, { status: e.target.value }, stay)}>
                {Object.entries(t("admin.status")).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
              <TextButton onClick={() => window.confirm(t("admin.confirmDelete")) && router.delete(`/admin/help_requests/${request.id}`, stay)}>{t("common.delete")}</TextButton>
            </div>
          </Card>
        )}
      </Section>

      <Section title={t("admin.places")} empty={t("admin.noPlaces")} items={places}>
        {(place) => <PlaceCard key={place.id} place={place} />}
      </Section>

      <Section title={t("admin.reported")} empty={t("admin.noReports")} items={reported}>
        {(post) => (
          <PostCard key={`${post.type}-${post.id}`} post={post}>
            <Button onClick={() => moderate(post, "hide")}>{t("admin.hide")}</Button>
            <Button variant="secondary" onClick={() => moderate(post, "restore")}>{t("admin.fine")}</Button>
          </PostCard>
        )}
      </Section>

      {hidden.length > 0 && (
        <Section title={t("admin.hidden")} items={hidden}>
          {(post) => (
            <PostCard key={`${post.type}-${post.id}`} post={post}>
              <Button variant="secondary" onClick={() => moderate(post, "restore")}>{t("admin.restore")}</Button>
            </PostCard>
          )}
        </Section>
      )}
    </PageContainer>
  );
}
