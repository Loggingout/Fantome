
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { aviationCTA } from "../../../data/aviation.data";

export default function AviationCTA() {
  return (
    <section className="px-6 pb-24 pt-10">
      <motion.div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/50 px-7 py-16 text-center sm:px-12 sm:py-20"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_65%)]" />

        <div className="relative mx-auto max-w-3xl">
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            {aviationCTA.eyebrow}
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            {aviationCTA.title}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            {aviationCTA.description}
          </p>

          <Link
            to={aviationCTA.button.href}
            className="group mt-10 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200"
          >
            {aviationCTA.button.label}

            <ArrowUpRight
              size={17}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
