
import { motion } from "framer-motion";
import { entertainmentHero } from "../../../data/entertainment.data";

export default function EntertainmentHero() {
  return (
    <section className="relative flex min-h-[650px] items-center overflow-hidden px-6 py-28 sm:min-h-[700px]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-800/20 blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      </div>

      <motion.div
        className="relative mx-auto w-full max-w-6xl text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="inline-flex items-center rounded-full border border-neutral-800 bg-neutral-900/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-neutral-400">
          {entertainmentHero.eyebrow}
        </span>

        <h1 className="mx-auto mt-8 max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
          {entertainmentHero.title}
          <span className="block text-neutral-500">
            {entertainmentHero.titleAccent}
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          {entertainmentHero.description}
        </p>

        <div className="mx-auto mt-14 flex max-w-md items-center justify-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-neutral-700" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-600">
            {entertainmentHero.footer}
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-neutral-700" />
        </div>
      </motion.div>
    </section>
  );
}
