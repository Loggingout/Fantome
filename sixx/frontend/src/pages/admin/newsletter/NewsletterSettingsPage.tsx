import { useEffect, useState, type FormEvent } from "react";

import PageContainer, { DashCard, SectionHeader } from "../../../components/layout/PageContainer";
import {
  getDigestPreview,
  getDigestSettings,
  saveDigestSettings,
  type DigestArticle,
  type DigestSettings,
} from "../../../services/newsletterSettingsService";

const MAX_TOPICS = 10;
const MAX_TOPIC_LENGTH = 120;
const MAX_INTRO_LENGTH = 200;

function errorMessage(error: unknown, fallback: string) {
  const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message;
  return message ?? fallback;
}

export default function NewsletterSettingsPage() {
  const [digests, setDigests] = useState<DigestSettings[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    getDigestSettings()
      .then((data) => {
        if (isCurrent) setDigests(data);
      })
      .catch((error) => {
        if (isCurrent) setLoadError(errorMessage(error, "Unable to load newsletter settings."));
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  return (
    <PageContainer>
      <SectionHeader title="Newsletter Settings" />

      {loadError && (
        <p role="alert" className="mb-4 rounded-lg border border-red-900/50 bg-red-950/20 px-4 py-3 text-sm text-red-300">
          {loadError}
        </p>
      )}

      {!digests && !loadError && <p className="text-sm text-neutral-500">Loading settings...</p>}

      {digests && (
        <div className="grid gap-6 xl:grid-cols-2">
          {digests.map((digest) => (
            <DigestEditor key={digest.kind} initial={digest} />
          ))}
        </div>
      )}
    </PageContainer>
  );
}

function DigestEditor({ initial }: { initial: DigestSettings }) {
  const [intro, setIntro] = useState(initial.intro);
  const [topics, setTopics] = useState<string[]>(initial.topics);
  const [articles, setArticles] = useState<DigestArticle[] | null>(null);
  const [subject, setSubject] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    let isCurrent = true;

    getDigestPreview(initial.kind)
      .then((preview) => {
        if (!isCurrent) return;
        setArticles(preview.articles);
        setSubject(preview.subject);
      })
      .catch(() => {
        if (isCurrent) setSubject("");
      });

    return () => {
      isCurrent = false;
    };
  }, [initial.kind]);

  function updateTopic(index: number, value: string) {
    setTopics((current) => current.map((topic, position) => (position === index ? value : topic)));
  }

  function removeTopic(index: number) {
    setTopics((current) => current.filter((_, position) => position !== index));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const cleanIntro = intro.trim();
    const cleanTopics = topics.map((topic) => topic.trim()).filter(Boolean);

    if (!cleanIntro) {
      setFeedback({ type: "error", message: "Enter an intro line." });
      return;
    }
    if (cleanTopics.length === 0) {
      setFeedback({ type: "error", message: "Add at least one topic." });
      return;
    }

    setIsSaving(true);
    try {
      const saved = await saveDigestSettings(initial.kind, { intro: cleanIntro, topics: cleanTopics });
      setIntro(saved.intro);
      setTopics(saved.topics);
      setFeedback({ type: "success", message: "Saved. The next issue will use these settings." });

      getDigestPreview(initial.kind)
        .then((preview) => {
          setArticles(preview.articles);
          setSubject(preview.subject);
        })
        .catch(() => undefined);
    } catch (error) {
      setFeedback({ type: "error", message: errorMessage(error, "Unable to save settings.") });
    } finally {
      setIsSaving(false);
    }
  }

  const previewTopics = topics.map((topic) => topic.trim()).filter(Boolean);
  const inputClass =
    "w-full rounded-xl border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm text-white placeholder:text-neutral-500";

  return (
    <DashCard className="flex flex-col gap-6 p-6">
      <div>
        <h3 className="text-xl font-semibold text-white">{initial.label}</h3>
        <p className="text-sm text-neutral-500">{initial.frequency}</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-2 text-sm text-neutral-300">
          Intro line
          <textarea
            value={intro}
            maxLength={MAX_INTRO_LENGTH}
            onChange={(event) => setIntro(event.target.value)}
            className={`${inputClass} h-24 resize-none`}
          />
        </label>

        <div className="flex flex-col gap-2">
          <p className="text-sm text-neutral-300">Topics</p>
          {topics.map((topic, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                value={topic}
                maxLength={MAX_TOPIC_LENGTH}
                onChange={(event) => updateTopic(index, event.target.value)}
                aria-label={`Topic ${index + 1}`}
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => removeTopic(index)}
                className="shrink-0 rounded-xl border border-neutral-700 px-3 py-3 text-sm text-neutral-400 transition hover:border-neutral-500 hover:text-white"
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            disabled={topics.length >= MAX_TOPICS}
            onClick={() => setTopics((current) => [...current, ""])}
            className="self-start rounded-xl border border-dashed border-neutral-700 px-4 py-2 text-sm text-neutral-300 transition hover:border-neutral-500 disabled:opacity-40"
          >
            Add topic
          </button>
        </div>

        {feedback && (
          <p
            role={feedback.type === "error" ? "alert" : "status"}
            className={`rounded-lg border px-4 py-3 text-sm ${
              feedback.type === "error"
                ? "border-red-900/50 bg-red-950/20 text-red-300"
                : "border-emerald-900/50 bg-emerald-950/20 text-emerald-300"
            }`}
          >
            {feedback.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-xl bg-white py-3 font-semibold text-black transition hover:bg-neutral-200 disabled:opacity-60"
        >
          {isSaving ? "Saving..." : "Save Settings"}
        </button>
      </form>

      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">Preview</p>
        <EmailPreview
          subject={subject}
          label={initial.label}
          frequency={initial.frequency}
          intro={intro.trim()}
          topics={previewTopics}
          articles={initial.includesArticles ? articles : null}
          showArticles={initial.includesArticles}
        />
      </div>
    </DashCard>
  );
}

function EmailPreview({
  subject,
  label,
  frequency,
  intro,
  topics,
  articles,
  showArticles,
}: {
  subject: string;
  label: string;
  frequency: string;
  intro: string;
  topics: string[];
  articles: DigestArticle[] | null;
  showArticles: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      {subject && <p className="truncate text-xs text-neutral-500">Subject: {subject}</p>}
      <div className="overflow-hidden rounded-xl border border-neutral-700 bg-white text-zinc-900">
        <div className="h-1 bg-red-600" />
        <div className="flex flex-col gap-3 p-5 text-sm">
          <p className="text-[10px] font-bold uppercase tracking-widest text-red-700">{frequency}</p>
          <h4 className="text-base font-bold leading-tight">{label}</h4>
          <p className="leading-relaxed text-zinc-600">{intro || "Your intro line appears here."}</p>

          <div>
            <p className="font-semibold">In this issue</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-zinc-700">
              {topics.length > 0 ? topics.map((topic, index) => <li key={index}>{topic}</li>) : <li>No topics yet</li>}
            </ul>
          </div>

          {showArticles && (
            <div>
              <p className="font-semibold">Recent blog articles</p>
              {articles === null ? (
                <p className="text-zinc-500">Loading articles...</p>
              ) : articles.length > 0 ? (
                <ul className="mt-1 space-y-1 text-zinc-700">
                  {articles.map((article) => (
                    <li key={article.url}>{article.title}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-zinc-500">No articles published last month.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
