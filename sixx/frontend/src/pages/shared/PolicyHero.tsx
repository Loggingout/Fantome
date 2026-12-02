import { ShieldCheck } from "lucide-react";

interface PolicyHeroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  effectiveDate?: string;
  lastUpdated?: string;
}

export default function PolicyHero({
  eyebrow = "Fantome Technologies",
  title,
  subtitle,
  effectiveDate,
  lastUpdated,
}: PolicyHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-neutral-800 bg-neutral-950">
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/30 via-transparent to-neutral-950" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 sm:pb-16 sm:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/80 px-4 py-2 text-xs font-medium tracking-[0.16em] text-neutral-400 uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            {eyebrow}
          </div>

          <h1 className="mt-7 wrap-break-word text-3xl font-semibold text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-neutral-400 sm:text-base">
            {subtitle}
          </p>

          {(effectiveDate || lastUpdated) && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-neutral-500">
              {effectiveDate && (
                <span>
                  Effective Date:{" "}
                  <span className="text-neutral-300">{effectiveDate}</span>
                </span>
              )}

              {lastUpdated && (
                <span>
                  Last Updated:{" "}
                  <span className="text-neutral-300">{lastUpdated}</span>
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}