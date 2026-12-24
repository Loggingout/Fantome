
import { useEffect } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Megaphone } from "lucide-react";

const AdvertisementHero = () => {
  const audienceCount = useMotionValue(0);

  const formattedCount = useTransform(audienceCount, (value) =>
    Math.round(value).toLocaleString("en-US")
  );

  useEffect(() => {
    const controls = animate(audienceCount, 40000, {
      duration: 5,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [audienceCount]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative isolate flex min-h-[620px] w-full items-center overflow-hidden border-b border-white/[0.06] px-4 py-20 sm:px-8 sm:py-24 lg:min-h-[700px] lg:px-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-violet-500/[0.10] blur-[120px]" />
        <div className="absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-sky-500/[0.08] blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.055),transparent_55%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 sm:gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full max-w-3xl"
        >
          <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-300 sm:mb-8 sm:px-4 sm:text-xs sm:tracking-[0.2em]">
            <Megaphone className="h-3.5 w-3.5 shrink-0 text-violet-300" />
            Advertising with Fantome Technologies
          </div>

          <h1 className="font-serif text-[clamp(2.5rem,8vw,5.25rem)] leading-[1.08] tracking-tight text-white">
            Put your brand
            <span className="mt-2 block text-neutral-400">
              where attention lives.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-neutral-400 sm:mt-8 sm:text-lg sm:leading-8">
            Connect your business with audiences across the Fantome
            Technologies ecosystem. Explore advertising opportunities,
            tell us what you're looking to achieve, and apply to reach
            the platforms that make sense for your brand.
          </p>

          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row sm:mt-10 sm:gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("advertisement-inquiry")}
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200 sm:px-7"
            >
              Apply to Advertise
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("advertisement-reach")}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-white/30 hover:bg-white/[0.05] hover:text-white sm:px-7"
            >
              Explore Our Reach
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/10 pt-5 text-xs text-neutral-500 sm:mt-12 sm:gap-x-6 sm:pt-6 sm:text-sm">
            <span>Independent platforms</span>
            <span className="h-1 w-1 rounded-full bg-neutral-700" />
            <span>Flexible opportunities</span>
            <span className="h-1 w-1 rounded-full bg-neutral-700" />
            <span>Direct campaign management</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl min-w-0"
        >
          <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-violet-500/10 via-transparent to-sky-500/10 blur-2xl sm:-inset-4" />

          <div className="relative min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/80 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8 md:p-10">
            <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-violet-400/[0.07] blur-[80px]" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] sm:h-11 sm:w-11 sm:rounded-2xl">
                  <UsersIcon />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:text-xs sm:tracking-[0.2em]">
                    FT Ecosystem
                  </p>
                  <p className="mt-1 text-sm text-neutral-300">
                    Growing audience
                  </p>
                </div>
              </div>

              <div className="my-8 min-w-0 sm:my-10">
                <div className="flex min-w-0 items-baseline gap-1 whitespace-nowrap font-serif leading-none tracking-tight text-white">
                  <motion.span
                    className="min-w-0 text-[clamp(2.7rem,11vw,6rem)]"
                  >
                    {formattedCount}
                  </motion.span>
                  <span className="shrink-0 text-[clamp(2rem,7vw,4rem)] text-violet-300">
                    +
                  </span>
                </div>

                <p className="mt-4 text-base font-medium text-white sm:text-xl">
                  People reached. And growing.
                </p>

                <p className="mt-3 max-w-sm text-xs leading-6 text-neutral-400 sm:text-sm sm:leading-7">
                  An expanding audience across the Fantome Technologies
                  ecosystem creates opportunities for businesses to
                  introduce their brands to new people.
                </p>
              </div>

              <div className="border-t border-white/10 pt-5 sm:pt-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-neutral-500 sm:text-xs sm:tracking-[0.16em]">
                      Our direction
                    </p>
                    <p className="mt-2 text-xs font-medium text-white sm:text-sm">
                      More platforms. More opportunities.
                    </p>
                  </div>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] sm:h-10 sm:w-10">
                    <ArrowUpRight className="h-4 w-4 text-neutral-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const UsersIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5 text-violet-300"
    aria-hidden="true"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="10" cy="7" r="4" />
    <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export default AdvertisementHero;
