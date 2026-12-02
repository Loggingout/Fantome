
import { motion } from "framer-motion";
import {
  RefreshCw,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

import { entertainmentApproach } from "../../../data/entertainment.data";

const icons = {
  RefreshCw,
  Lightbulb,
};

export default function EntertainmentApproach() {
  return (
    <section className="border-y border-neutral-900 bg-neutral-900/20 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-16 max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            {entertainmentApproach.eyebrow}
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            {entertainmentApproach.title}
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            {entertainmentApproach.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {entertainmentApproach.directions.map((direction, index) => {
            const Icon = icons[direction.icon as keyof typeof icons];

            return (
              <motion.article
                key={direction.number}
                className="group flex h-full flex-col rounded-2xl border border-neutral-800 bg-neutral-950/70 p-7 transition-colors duration-300 hover:border-neutral-700 sm:p-10"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >
                <div className="mb-12 flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-300 transition-colors group-hover:text-white">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <span className="text-xs tracking-[0.2em] text-neutral-600">
                    {direction.number}
                  </span>
                </div>

                <h3 className="max-w-md text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  {direction.title}
                </h3>

                <p className="mt-5 flex-1 leading-relaxed text-neutral-400">
                  {direction.description}
                </p>

                <div className="mt-10 flex items-center gap-3 border-t border-neutral-800 pt-6">
                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.5}
                    className="text-neutral-500"
                  />

                  <span className="text-sm text-neutral-500">
                    {direction.footer}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="mt-16 max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-lg leading-relaxed text-neutral-300 sm:text-xl">
            {entertainmentApproach.closingStatement}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
