
import { motion } from "framer-motion";
import {
  Globe2,
  Target,
  TrendingUp,
} from "lucide-react";

import { entertainmentFuture } from "../../../data/entertainment.data";

const icons = {
  Globe2,
  Target,
  TrendingUp,
};

export default function EntertainmentFuture() {
  return (
    <section className="relative overflow-hidden border-y border-neutral-900 bg-neutral-900/20 px-6 py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-1/2 size-[500px] -translate-y-1/2 rounded-full bg-neutral-800/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              {entertainmentFuture.eyebrow}
            </span>

            <h2 className="mt-6 max-w-lg text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
              {entertainmentFuture.title}
            </h2>

            <p className="mt-7 max-w-lg text-base leading-relaxed text-neutral-400 sm:text-lg">
              {entertainmentFuture.description}
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-xl leading-relaxed text-neutral-300 sm:text-2xl">
              {entertainmentFuture.statement}
            </p>

            <p className="mt-6 leading-relaxed text-neutral-500">
              {entertainmentFuture.secondaryStatement}
            </p>
          </div>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 border-t border-neutral-800 sm:grid-cols-3">
          {entertainmentFuture.principles.map((principle, index) => {
            const Icon = icons[principle.icon as keyof typeof icons];

            return (
              <motion.article
                key={principle.number}
                className="border-b border-neutral-800 py-9 sm:border-b-0 sm:px-7 sm:py-10 sm:first:pl-0 sm:last:pr-0 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-neutral-800"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <div className="mb-8 flex items-center justify-between">
                  <Icon
                    size={23}
                    strokeWidth={1.4}
                    className="text-neutral-300"
                  />

                  <span className="text-xs tracking-[0.2em] text-neutral-600">
                    {principle.number}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  {principle.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
                  {principle.description}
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
            {entertainmentFuture.closingStatement}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
