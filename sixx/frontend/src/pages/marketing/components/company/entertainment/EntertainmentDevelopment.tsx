
import { motion } from "framer-motion";
import {
  Code2,
  Handshake,
  ArrowUpRight,
} from "lucide-react";

import { entertainmentDevelopment } from "../../../data/entertainment.data";

const icons = {
  Code2,
  Handshake,
};

export default function EntertainmentDevelopment() {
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
            {entertainmentDevelopment.eyebrow}
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            {entertainmentDevelopment.title}
          </h2>
        </div>

        <p className="max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          {entertainmentDevelopment.description}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {entertainmentDevelopment.models.map((model, index) => {
          const Icon = icons[model.icon as keyof typeof icons];

          return (
            <motion.article
              key={model.number}
              className="group flex h-full flex-col rounded-2xl border border-neutral-800 bg-neutral-900/30 p-7 transition-colors duration-300 hover:border-neutral-700 sm:p-10"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
            >
              <div className="mb-12 flex items-center justify-between">
                <div className="flex size-12 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-950 text-neutral-300 transition-colors group-hover:text-white">
                  <Icon size={23} strokeWidth={1.5} />
                </div>

                <span className="text-xs tracking-[0.2em] text-neutral-600">
                  {model.number}
                </span>
              </div>

              <h3 className="text-2xl font-semibold text-white sm:text-3xl">
                {model.title}
              </h3>

              <p className="mt-5 flex-1 leading-relaxed text-neutral-400">
                {model.description}
              </p>

              <ul className="mt-8 space-y-3 border-t border-neutral-800 pt-7">
                {model.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-neutral-400"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-neutral-600" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex items-center gap-3 border-t border-neutral-800 pt-6">
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.5}
                  className="text-neutral-500"
                />

                <span className="text-sm text-neutral-500">
                  {model.footer}
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>

      <motion.div
        className="mt-14 border-l border-neutral-700 pl-6 sm:pl-8"
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <p className="max-w-3xl text-lg leading-relaxed text-neutral-300 sm:text-xl">
          {entertainmentDevelopment.closingStatement}
        </p>
      </motion.div>
    </section>
  );
}
