import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Clock, Eye, FileText } from "lucide-react";

import PageContainer, { DashCard, SectionHeader } from "../../../components/layout/PageContainer";
import GradientStatCard from "../../../components/cards/GradientStatCard";
import {
  CHART_COLORS,
  DaypartDoughnut,
  DaypartLegend,
  HourlyBarChart,
  PAGE_COLORS,
  TrendChart,
  formatHour,
  formatUtcDay,
} from "../../../components/charts/AnalyticsCharts";
import {
  getBlogAnalytics,
  getBlogTiming,
  type BlogAnalyticsRow,
  type BlogTimingSummary,
} from "../../../services/blogAnalyticsService";

const numberFormat = new Intl.NumberFormat("en-US");

function formatTime(milliseconds: number) {
  const seconds = Math.round(milliseconds / 1000);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours ? `${hours}h ${minutes}m` : minutes ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
}

export default function BlogAnalyticsPage() {
  const [articles, setArticles] = useState<BlogAnalyticsRow[]>([]);
  const [timing, setTiming] = useState<BlogTimingSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"opens" | "readTimeMs">("opens");
  const [selectedArticles, setSelectedArticles] = useState<string[] | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([getBlogAnalytics(), getBlogTiming()])
      .then(([rows, timingData]) => {
        if (!active) return;
        setArticles(rows);
        setTiming(timingData);
      })
      .catch(() => {
        if (active) setError("Unable to load article analytics.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const sorted = [...articles].sort((left, right) => right[sortBy] - left[sortBy]);
  const totals = timing?.totals;
  const daily = timing?.daily ?? [];
  const articleTrends = timing?.articleTrends ?? [];
  const activeArticles = selectedArticles ?? articleTrends.slice(0, 3).map((trend) => trend.id);
  const toggleArticle = (id: string) => {
    setSelectedArticles(activeArticles.includes(id) ? activeArticles.filter((item) => item !== id) : [...activeArticles, id]);
  };
  const hourly = timing?.hourly ?? [];
  const dayparts = timing?.dayparts ?? [];
  const peak = hourly.length ? hourly.reduce((best, row) => (row.opens > best.opens ? row : best)) : null;

  return (
    <PageContainer>
      <SectionHeader title="Opened Blog Posts Analytics" />
      <div className="space-y-5">
        <p className="text-sm text-neutral-400">
          Reader opens and active read time are tracked from this update onward. Signed-in admin activity and manual adjustments are excluded. Earlier reactions may include admin votes.
        </p>
        {error && (
          <p role="alert" className="rounded-lg border border-red-900/50 bg-red-950/20 px-4 py-3 text-sm text-red-300">
            {error}
          </p>
        )}

        {isLoading ? (
          <p role="status" className="text-sm text-neutral-400">Loading article analytics...</p>
        ) : !error && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <GradientStatCard label="Opens" value={numberFormat.format(totals?.opens ?? 0)} sub="Last 30 days" icon={Eye} tone="rose" />
              <GradientStatCard label="Total read time" value={formatTime(totals?.readTimeMs ?? 0)} sub="Last 30 days" icon={Clock} tone="violet" />
              <GradientStatCard label="Avg. per open" value={formatTime(totals?.averageReadMs ?? 0)} sub="Last 30 days" icon={BookOpen} tone="sky" />
              <GradientStatCard label="Published articles" value={numberFormat.format(articles.length)} sub="All time" icon={FileText} tone="amber" />
            </div>

            <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
              <DashCard className="gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500">Traffic</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">Article opens over the last 30 days</h3>
                </div>
                {articleTrends.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {articleTrends.map((trend, index) => {
                      const isActive = activeArticles.includes(trend.id);
                      return (
                        <button
                          key={trend.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => toggleArticle(trend.id)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition ${
                            isActive ? "border-neutral-600 bg-neutral-800 text-white" : "border-neutral-800 text-neutral-500 hover:text-neutral-300"
                          }`}
                        >
                          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: PAGE_COLORS[index % PAGE_COLORS.length] }} />
                          {trend.title}
                        </button>
                      );
                    })}
                  </div>
                )}
                <TrendChart
                  labels={daily.map((day) => formatUtcDay(day.date))}
                  series={[
                    { label: "Opens", data: daily.map((day) => day.opens), color: CHART_COLORS.rose },
                    { label: "Reader likes", data: daily.map((day) => day.likes), color: "#22c55e", fill: false },
                    {
                      label: "Read time (min)",
                      data: daily.map((day) => Math.round((day.readTimeMs / 60000) * 10) / 10),
                      color: CHART_COLORS.violet,
                      fill: false,
                      axis: "right",
                    },
                    ...articleTrends
                      .map((trend, index) => ({ trend, index }))
                      .filter(({ trend }) => activeArticles.includes(trend.id))
                      .map(({ trend, index }) => ({
                        label: trend.title,
                        data: trend.daily.map((day) => day.opens),
                        color: PAGE_COLORS[index % PAGE_COLORS.length],
                        fill: false,
                        dashed: true,
                      })),
                  ]}
                />
              </DashCard>

              <DashCard className="gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500">Time of day</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">Opens by daypart (UTC)</h3>
                </div>
                <DaypartDoughnut items={dayparts} />
                <DaypartLegend items={dayparts} unit="opens" />
              </DashCard>
            </div>

            <DashCard className="gap-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500">Hourly</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">Opens by hour of day (UTC)</h3>
                </div>
                {peak && peak.opens > 0 && (
                  <p className="text-sm text-neutral-400">
                    Peak hour <span className="font-semibold text-white">{formatHour(peak.hour)}</span> · {numberFormat.format(peak.opens)} opens
                  </p>
                )}
              </div>
              {(totals?.opens ?? 0) === 0 ? (
                <p className="text-sm text-neutral-500">No article opens have been recorded in the last 30 days.</p>
              ) : (
                <HourlyBarChart
                  labels={hourly.map((row) => formatHour(row.hour))}
                  values={hourly.map((row) => row.opens)}
                  label="Opens"
                  color={CHART_COLORS.rose}
                />
              )}
            </DashCard>

            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-neutral-400">Published articles</p>
              <label className="flex items-center gap-2 text-xs text-neutral-400">
                Sort by
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as "opens" | "readTimeMs")}
                  className="rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm text-white"
                >
                  <option value="opens">Most opened</option>
                  <option value="readTimeMs">Most read time</option>
                </select>
              </label>
            </div>

            {articles.length === 0 ? (
              <p className="text-sm text-neutral-400">No published articles yet.</p>
            ) : (
              <DashCard className="gap-0">
                <div className="overflow-x-auto">
                <table className="w-full min-w-3xl text-left text-sm">
                  <thead className="border-b border-neutral-800 text-xs uppercase tracking-widest text-neutral-500">
                    <tr>
                      <th className="px-5 py-4">Article</th>
                      <th className="px-4 py-4">Opens</th>
                      <th className="px-4 py-4">Total read time</th>
                      <th className="px-4 py-4">Avg. per open</th>
                      <th className="px-4 py-4">Reader likes</th>
                      <th className="px-4 py-4">Reader dislikes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800">
                    {sorted.map((article) => (
                      <tr key={article.id}>
                        <td className="px-5 py-4">
                          <Link className="text-white hover:underline" to={`/blog/${encodeURIComponent(article.slug)}`} target="_blank" rel="noopener noreferrer">
                            {article.title}
                          </Link>
                        </td>
                        <td className="px-4 py-4 text-neutral-300">{article.opens.toLocaleString()}</td>
                        <td className="px-4 py-4 text-neutral-300">{formatTime(article.readTimeMs)}</td>
                        <td className="px-4 py-4 text-neutral-400">{article.opens ? formatTime(article.readTimeMs / article.opens) : "—"}</td>
                        <td className="px-4 py-4 text-neutral-300">{article.realLikes.toLocaleString()}</td>
                        <td className="px-4 py-4 text-neutral-300">{article.realDislikes.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </DashCard>
            )}
          </>
        )}
      </div>
    </PageContainer>
  );
}
