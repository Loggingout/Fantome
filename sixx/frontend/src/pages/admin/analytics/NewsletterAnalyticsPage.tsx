import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DollarSign, Eye, Mail, MousePointerClick, Target } from "lucide-react";

import PageContainer, { DashCard, SectionHeader } from "../../../components/layout/PageContainer";
import {
  getNewsletterAnalytics,
  type NewsletterAnalytics,
} from "../../../services/newsletterAnalyticsService";

const numberFormat = new Intl.NumberFormat("en-US");

const DIGEST_LABELS = {
  weekly: { title: "Fantome Tech Brief", frequency: "Every Friday" },
  monthly: { title: "Fantome Company Updates", frequency: "Once a month" },
} as const;

function formatDate(value: string | null) {
  if (!value) return "Never";
  return new Date(value).toLocaleString("en-US", {
    timeZone: "UTC",
    dateStyle: "medium",
    timeStyle: "short",
  }) + " UTC";
}

export default function NewsletterAnalyticsPage() {
  const [analytics, setAnalytics] = useState<NewsletterAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    getNewsletterAnalytics()
      .then((data) => {
        if (isCurrent) setAnalytics(data);
      })
      .catch((loadError) => {
        if (isCurrent) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load newsletter analytics.",
          );
        }
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const metrics = [
    {
      label: "Total Subscribers",
      value: isLoading ? "—" : numberFormat.format(analytics?.totalSubscribers ?? 0),
      detail: "Currently subscribed",
      icon: Mail,
      tracked: true,
    },
    {
      label: "Open Rate",
      value: "Not tracked",
      detail: "No email open events recorded",
      icon: Eye,
      tracked: false,
    },
    {
      label: "Click Rate",
      value: "Not tracked",
      detail: "Email link clicks are not attributed",
      icon: MousePointerClick,
      tracked: false,
    },
    {
      label: "Conversions",
      value: "Not tracked",
      detail: "No conversion events recorded",
      icon: Target,
      tracked: false,
    },
    {
      label: "Revenue Generated",
      value: "Not tracked",
      detail: "Revenue attribution is not configured",
      icon: DollarSign,
      tracked: false,
    },
  ];

  return (
    <PageContainer>
      <SectionHeader title="Newsletter Analytics" />

      {error && (
        <p role="alert" className="mb-4 rounded-lg border border-red-900/50 bg-red-950/20 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-5">
          {metrics.map(({ label, value, detail, icon: Icon, tracked }) => (
            <article
              key={label}
              className="flex min-w-0 flex-col gap-4 rounded-xl border border-neutral-800 bg-neutral-900 p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                  {label}
                </p>
                <Icon className="h-4 w-4 shrink-0 text-neutral-500" aria-hidden="true" />
              </div>

              <p className={`wrap-break-word font-semibold leading-tight text-white ${tracked ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}`}>
                {value}
              </p>

              <p className="mt-auto text-xs text-neutral-600">{detail}</p>
            </article>
          ))}
        </div>

        {!error && !isLoading && analytics && (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              {(analytics.digests ?? []).map((digest) => (
                <DashCard key={digest.kind} className="gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-sm font-semibold text-white">{DIGEST_LABELS[digest.kind].title}</h2>
                    <span className="text-xs text-neutral-500">{DIGEST_LABELS[digest.kind].frequency}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-400">
                    {numberFormat.format(digest.issuesSent)} issues sent · {numberFormat.format(digest.emailsSent)} emails
                    {digest.pendingEmails > 0 && ` · ${numberFormat.format(digest.pendingEmails)} pending`}
                  </p>
                  <p className="text-xs text-neutral-600">Last sent: {formatDate(digest.lastSentAt)}</p>
                </DashCard>
              ))}
            </div>

            <DashCard className="gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-white">Recent issues</h2>
                <Link to="/admin/newsletter/settings" className="text-sm text-red-400 hover:text-red-300">
                  Edit digest content
                </Link>
              </div>

              {!analytics.recentIssues?.length ? (
                <p className="text-sm text-neutral-400">No issues have been scheduled yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-neutral-400">
                    <thead className="text-xs uppercase tracking-widest text-neutral-500">
                      <tr>
                        <th className="py-2 pr-4 font-medium">Issue</th>
                        <th className="py-2 pr-4 font-medium">Scheduled</th>
                        <th className="py-2 pr-4 font-medium">Status</th>
                        <th className="py-2 pr-4 font-medium">Sent</th>
                        <th className="py-2 font-medium">Pending</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(analytics.recentIssues ?? []).map((issue) => (
                        <tr key={issue.key} className="border-t border-neutral-800">
                          <td className="py-2 pr-4 text-white">{DIGEST_LABELS[issue.kind].title}</td>
                          <td className="py-2 pr-4">{formatDate(issue.sendAt)}</td>
                          <td className="py-2 pr-4">{issue.completedAt ? "Completed" : "Pending send"}</td>
                          <td className="py-2 pr-4">{numberFormat.format(issue.sent)}</td>
                          <td className="py-2">{numberFormat.format(issue.pending)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </DashCard>

            <p className="text-xs leading-relaxed text-neutral-600">
              Open and click rates, conversions, and revenue require tracking events that are not currently collected.
            </p>
          </>
        )}
      </div>
    </PageContainer>
  );
}
