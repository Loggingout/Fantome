
import { motion } from "framer-motion";
import { Clock3, ArrowUpRight, Workflow } from "lucide-react";

import { aviationCurrentDevelopment } from "../../../data/aviation.data";

export default function AviationCurrentDevelopment() {
  return (
    <section className="border-y border-neutral-800 bg-neutral-900/30">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-14 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-neutral-500 text-xs tracking-[0.2em] uppercase">
              {aviationCurrentDevelopment.eyebrow}
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
              {aviationCurrentDevelopment.title}
            </h2>

            <p className="mt-6 text-neutral-400 text-lg leading-relaxed">
              {aviationCurrentDevelopment.description}
            </p>

            <p className="mt-5 text-neutral-500 leading-relaxed">
              {aviationCurrentDevelopment.secondaryDescription}
            </p>

            <div className="mt-9 flex items-center gap-3 text-sm text-neutral-300">
              <span className="w-8 h-px bg-neutral-600" />
              <span>{aviationCurrentDevelopment.status}</span>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl border border-neutral-800 bg-neutral-900 flex items-center justify-center">
                  <Workflow
                    size={22}
                    strokeWidth={1.5}
                    className="text-neutral-300"
                  />
                </div>

                <span className="text-xs text-neutral-500 tracking-widest uppercase">
                  {aviationCurrentDevelopment.visualLabel}
                </span>
              </div>

              <div className="mt-12">
                <div className="flex items-center gap-3">
                  <Clock3
                    size={18}
                    strokeWidth={1.5}
                    className="text-neutral-400"
                  />
                  <span className="text-sm text-neutral-400">
                    {aviationCurrentDevelopment.focusLabel}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-white leading-snug">
                  {aviationCurrentDevelopment.focusTitle}
                </h3>

                <p className="mt-4 text-neutral-500 leading-relaxed">
                  {aviationCurrentDevelopment.focusDescription}
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-neutral-800 flex items-center justify-between gap-4">
                <span className="text-sm text-neutral-500">
                  {aviationCurrentDevelopment.footer}
                </span>

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.5}
                  className="text-neutral-400 shrink-0"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
