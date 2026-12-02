
import { motion } from "framer-motion";
import {
  Sparkles,
  Lightbulb,
  Building2,
  Compass,
} from "lucide-react";

import { entertainmentWhy } from "../../../data/entertainment.data";

const icons = {
  Sparkles,
  Lightbulb,
  Building2,
  Compass,
};

export default function EntertainmentWhy() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <motion.div
        className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-20"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            {entertainmentWhy.eyebrow}
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            {entertainmentWhy.title}
          </h2>
        </div>

        <p className="max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          {entertainmentWhy.description}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-x-12 sm:grid-cols-2">
        {entertainmentWhy.reasons.map((reason, index) => {
          const Icon = icons[reason.icon as keyof typeof icons];

          return (
            <motion.article
              key={reason.number}
              className="border-t border-neutral-800 py-9 sm:py-10"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
            >
              <div className="mb-8 flex items-center justify-between">
                <Icon
                  size={24}
                  strokeWidth={1.4}
                  className="text-neutral-300"
                />

                <span className="text-xs tracking-[0.2em] text-neutral-600">
                  {reason.number}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-white sm:text-2xl">
                {reason.title}
              </h3>

              <p className="mt-4 max-w-xl leading-relaxed text-neutral-400">
                {reason.description}
              </p>
            </motion.article>
          );
        })}
      </div>

      <motion.div
        className="mt-12 border-l border-neutral-700 pl-6 sm:pl-8"
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <p className="max-w-3xl text-lg leading-relaxed text-neutral-300 sm:text-xl">
          {entertainmentWhy.closingStatement}
        </p>
      </motion.div>
    </section>
  );
}
