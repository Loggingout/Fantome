
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { entertainmentIntroduction } from "../../../data/entertainment.data";

export default function EntertainmentIntroduction() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            {entertainmentIntroduction.eyebrow}
          </span>

          <h2 className="mt-6 max-w-md text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            {entertainmentIntroduction.title}
          </h2>
        </motion.div>

        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="text-lg leading-relaxed text-neutral-300">
            {entertainmentIntroduction.description}
          </p>

          <p className="mt-6 leading-relaxed text-neutral-400">
            {entertainmentIntroduction.secondaryDescription}
          </p>

          <div className="mt-10 flex items-center gap-3 border-t border-neutral-800 pt-6">
            <div className="flex size-10 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900">
              <ArrowUpRight
                size={18}
                strokeWidth={1.5}
                className="text-neutral-300"
              />
            </div>

            <span className="text-sm text-neutral-500">
              {entertainmentIntroduction.footer}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
