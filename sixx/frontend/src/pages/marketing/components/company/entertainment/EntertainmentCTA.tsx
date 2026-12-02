
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { entertainmentCTA } from "../../../data/entertainment.data";

export default function EntertainmentCTA() {
  return (
    <section className="relative overflow-hidden px-6 py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-800/20 blur-[150px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      </div>

      <motion.div
        className="relative mx-auto max-w-4xl text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-300">
          <Sparkles size={21} strokeWidth={1.5} />
        </div>

        <span className="mt-8 inline-block text-xs uppercase tracking-[0.2em] text-neutral-500">
          {entertainmentCTA.eyebrow}
        </span>

        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          {entertainmentCTA.title}
          <span className="block text-neutral-500">
            {entertainmentCTA.titleAccent}
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          {entertainmentCTA.description}
        </p>

        <div className="mt-11 flex flex-col items-center justify-center gap-5">
          <Link
            to={entertainmentCTA.buttonLink}
            className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200"
          >
            {entertainmentCTA.buttonText}
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <span className="text-xs leading-relaxed text-neutral-600">
            {entertainmentCTA.footer}
          </span>
        </div>
      </motion.div>
    </section>
  );
}
