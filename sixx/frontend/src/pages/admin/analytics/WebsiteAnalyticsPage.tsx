import { useEffect, useState } from "react";
import { Clock, Eye, MousePointerClick, Users } from "lucide-react";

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
import { getWebsiteAnalyticsSummary, type WebsiteAnalyticsSummary } from "../../../services/websiteAnalyticsService";

const numberFormat = new Intl.NumberFormat("en-US");

function formatSeconds(seconds: number) {
  if (seconds <= 0) return "0s";
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  return minutes > 0 ? `${minutes}m ${remaining}s` : `${remaining}s`;
}

export default function WebsiteAnalyticsPage() {
  const [summary, setSummary] = useState<WebsiteAnalyticsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPages, setSelectedPages] = useState<string[] | null>(null);

  useEffect(() => {
    let isCurrent = true;
    getWebsiteAnalyticsSummary()
      .then((data) => {
        if (isCurrent) setSummary(data);
      })
      .catch((loadError) => {
        if (isCurrent) {
          setError(loadError instanceof Error ? loadError.message : "Unable to load website analytics.");
        }
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const totals = summary?.totals;
  const daily = summary?.daily ?? [];
  const pageTrends = summary?.pageTrends ?? [];
  const activePages = selectedPages ?? pageTrends.slice(0, 3).map((trend) => trend.page);
  const togglePage = (page: string) => {
    setSelectedPages(activePages.includes(page) ? activePages.filter((item) => item !== page) : [...activePages, page]);
  };
  const hourly = summary?.hourly ?? [];
  const dayparts = summary?.dayparts ?? [];
  const peak = hourly.length ? hourly.reduce((best, row) => (row.visits > best.visits ? row : best)) : null;

  return (
    <PageContainer>
      <SectionHeader title="Website Analytics" />
      {error && (
        <p role="alert" className="mb-4 rounded-lg border border-red-900/50 bg-red-950/20 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}
      {isLoading ? (
        <p role="status" className="text-sm text-neutral-400">Loading website analytics...</p>
      ) : !error && summary ? (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <GradientStatCard label="Visits" value={numberFormat.format(totals?.visits ?? 0)} sub="Last 30 days" icon={Eye} tone="rose" />
            <GradientStatCard label="Sessions" value={numberFormat.format(totals?.uniqueVisitors ?? 0)} sub="Anonymous browser sessions" icon={Users} tone="violet" />
            <GradientStatCard label="Avg. time on page" value={formatSeconds(totals?.averageVisitSeconds ?? 0)} sub="Public pages only" icon={Clock} tone="sky" />
            <GradientStatCard label="Platform clicks" value={numberFormat.format(totals?.linkClicks ?? 0)} sub="Outbound links" icon={MousePointerClick} tone="amber" />
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
            <DashCard className="gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-neutral-500">Traffic</p>
                <h3 className="mt-2 text-xl font-semibold text-white">Visits over the last 30 days</h3>
              </div>
              {pageTrends.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {pageTrends.map((trend, index) => {
                    const isActive = activePages.includes(trend.page);
                    return (
                      <button
                        key={trend.page}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => togglePage(trend.page)}
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition ${
                          isActive ? "border-neutral-600 bg-neutral-800 text-white" : "border-neutral-800 text-neutral-500 hover:text-neutral-300"
                        }`}
                      >
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: PAGE_COLORS[index % PAGE_COLORS.length] }} />
                        {trend.page}
                      </button>
                    );
                  })}
                </div>
              )}
              <TrendChart
                labels={daily.map((day) => formatUtcDay(day.date))}
                series={[
                  { label: "Visits", data: daily.map((day) => day.visits), color: CHART_COLORS.rose },
                  { label: "Sessions", data: daily.map((day) => day.uniqueVisitors), color: CHART_COLORS.violet },
                  { label: "Platform clicks", data: daily.map((day) => day.platformClicks), color: "#14b8a6", fill: false },
                  ...pageTrends
                    .map((trend, index) => ({ trend, index }))
                    .filter(({ trend }) => activePages.includes(trend.page))
                    .map(({ trend, index }) => ({
                      label: trend.page,
                      data: trend.daily.map((day) => day.visits),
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
                <h3 className="mt-2 text-xl font-semibold text-white">Visits by daypart (UTC)</h3>
              </div>
              <DaypartDoughnut items={dayparts} />
              <DaypartLegend items={dayparts} unit="visits" />
            </DashCard>
          </div>

          <DashCard className="gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-neutral-500">Hourly</p>
                <h3 className="mt-2 text-xl font-semibold text-white">Visits by hour of day (UTC)</h3>
              </div>
              {peak && peak.visits > 0 && (
                <p className="text-sm text-neutral-400">
                  Peak hour <span className="font-semibold text-white">{formatHour(peak.hour)}</span> · {numberFormat.format(peak.visits)} visits
                </p>
              )}
            </div>
            {(totals?.visits ?? 0) === 0 ? (
              <p className="text-sm text-neutral-500">No public website traffic has been recorded yet.</p>
            ) : (
              <HourlyBarChart
                labels={hourly.map((row) => formatHour(row.hour))}
                values={hourly.map((row) => row.visits)}
                label="Visits"
                color={CHART_COLORS.rose}
              />
            )}
          </DashCard>
        </div>
      ) : null}
    </PageContainer>
  );
}
