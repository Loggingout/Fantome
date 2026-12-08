import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";

import type { AnalyticsDaypart, DaypartKey } from "../../services/analyticsTimeOfDay";

ChartJS.register(ArcElement, BarElement, CategoryScale, Filler, Legend, LinearScale, LineElement, PointElement, Tooltip);

export const CHART_COLORS = {
  rose: "#f43f5e",
  red: "#dc2626",
  violet: "#a855f7",
  sky: "#0ea5e9",
  amber: "#f59e0b",
};

export const DAYPART_COLORS: Record<DaypartKey, string> = {
  night: CHART_COLORS.violet,
  morning: CHART_COLORS.amber,
  afternoon: CHART_COLORS.sky,
  evening: CHART_COLORS.rose,
};

export const PAGE_COLORS = [CHART_COLORS.sky, CHART_COLORS.amber, CHART_COLORS.violet, CHART_COLORS.red, "#22c55e"];

const tick = { color: "#737373" };
const grid = { color: "#262626" };
const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: "index" as const, intersect: false },
};

function withAlpha(hex: string, alpha: number) {
  const value = parseInt(hex.slice(1), 16);
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`;
}

export function formatHour(hour: number) {
  return `${String(hour).padStart(2, "0")}:00`;
}

export function formatUtcDay(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

interface TrendSeries {
  label: string;
  data: number[];
  color: string;
  fill?: boolean;
  dashed?: boolean;
  axis?: "left" | "right";
}

export function TrendChart({ labels, series }: { labels: string[]; series: TrendSeries[] }) {
  return (
    <div className="relative h-64">
      <Line
        data={{
          labels,
          datasets: series.map((item) => ({
            label: item.label,
            data: item.data,
            borderColor: item.color,
            backgroundColor: withAlpha(item.color, 0.18),
            fill: item.fill ?? true,
            tension: 0.35,
            borderWidth: 2,
            borderDash: item.dashed ? [6, 4] : undefined,
            yAxisID: item.axis === "right" ? "y1" : "y",
            pointRadius: 0,
            pointHoverRadius: 4,
          })),
        }}
        options={{
          ...baseOptions,
          plugins: {
            legend: { display: series.length > 1, labels: { color: "#d4d4d4", usePointStyle: true, boxWidth: 8 } },
          },
          scales: {
            x: { grid: { display: false }, ticks: { ...tick, maxTicksLimit: 8 } },
            y: { beginAtZero: true, grid, ticks: { ...tick, precision: 0 } },
            ...(series.some((item) => item.axis === "right")
              ? { y1: { position: "right" as const, beginAtZero: true, grid: { drawOnChartArea: false }, ticks: tick } }
              : {}),
          },
        }}
      />
    </div>
  );
}

export function HourlyBarChart({ labels, values, label, color }: { labels: string[]; values: number[]; label: string; color: string }) {
  return (
    <div className="relative h-64">
      <Bar
        data={{
          labels,
          datasets: [
            {
              label,
              data: values,
              backgroundColor: withAlpha(color, 0.85),
              borderRadius: 4,
              maxBarThickness: 22,
            },
          ],
        }}
        options={{
          ...baseOptions,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false }, ticks: { ...tick, maxRotation: 0, autoSkip: true, maxTicksLimit: 12 } },
            y: { beginAtZero: true, grid, ticks: { ...tick, precision: 0 } },
          },
        }}
      />
    </div>
  );
}

export function DaypartDoughnut({ items }: { items: AnalyticsDaypart[] }) {
  return (
    <div className="relative mx-auto h-56 w-56">
      <Doughnut
        data={{
          labels: items.map((item) => item.label),
          datasets: [
            {
              data: items.map((item) => item.value),
              backgroundColor: items.map((item) => DAYPART_COLORS[item.key]),
              borderWidth: 0,
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          cutout: "68%",
          plugins: { legend: { display: false } },
        }}
      />
    </div>
  );
}

export function DaypartLegend({ items, unit }: { items: AnalyticsDaypart[]; unit: string }) {
  return (
    <ul className="space-y-2 text-sm">
      {items.map((part) => (
        <li key={part.key} className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-neutral-300">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: DAYPART_COLORS[part.key] }} />
            {part.label}
            <span className="text-xs text-neutral-600">{part.range}</span>
          </span>
          <span className="text-neutral-400">
            {part.value.toLocaleString("en-US")} {unit} · {part.share}%
          </span>
        </li>
      ))}
    </ul>
  );
}
