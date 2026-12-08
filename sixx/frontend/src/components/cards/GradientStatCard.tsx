import type { LucideIcon } from "lucide-react";

export type GradientTone = "rose" | "violet" | "sky" | "amber";

const TONE_CLASSES: Record<GradientTone, string> = {
  rose: "from-rose-500 to-red-700",
  violet: "from-fuchsia-500 to-purple-700",
  sky: "from-sky-400 to-blue-600",
  amber: "from-amber-400 to-orange-600",
};

interface GradientStatCardProps {
  label: string;
  value: string;
  sub?: string;
  icon: LucideIcon;
  tone: GradientTone;
}

export default function GradientStatCard({ label, value, sub, icon: Icon, tone }: GradientStatCardProps) {
  return (
    <div className={`flex min-w-0 flex-col gap-4 rounded-2xl bg-gradient-to-br p-5 text-white shadow-lg ${TONE_CLASSES[tone]}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs uppercase tracking-widest text-white/80">{label}</span>
        <Icon className="h-5 w-5 shrink-0 text-white/80" aria-hidden="true" />
      </div>
      <span className="wrap-break-word text-2xl font-bold leading-none sm:text-3xl">{value}</span>
      {sub && <span className="mt-auto text-xs text-white/75">{sub}</span>}
    </div>
  );
}
