
import { motion } from "framer-motion";
import {
  Code2,
  Handshake,
  ArrowUpRight,
} from "lucide-react";

import { aviationDevelopment } from "../../../data/aviation.data";

const icons = {
  Code2,
  Handshake,
};

export default function AviationDevelopment() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        className="max-w-3xl mb-16"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-neutral-500 text-xs tracking-[0.2em] uppercase">
          {aviationDevelopment.eyebrow}
        </span>

        <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
          {aviationDevelopment.title}
        </h2>

        <p className="mt-6 text-neutral-400 text-lg leading-relaxed max-w-2xl">
          {aviationDevelopment.description}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {aviationDevelopment.paths.map((path, index) => {
          const Icon = icons[path.icon as keyof typeof icons];

          return (
            <motion.div
              key={path.number}
              className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/40 p-8 sm:p-10"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
              }}
            >
              <div className="flex items-center justify-between mb-12">
                <div className="w-12 h-12 rounded-xl border border-neutral-800 bg-neutral-950 flex items-center justify-center">
                  <Icon
                    size={21}
                    strokeWidth={1.5}
                    className="text-neutral-300"
                  />
                </div>

                <span className="text-xs tracking-widest text-neutral-600">
                  {path.number}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
                {path.title}
              </h3>

              <p className="text-neutral-400 leading-relaxed">
                {path.description}
              </p>

              <div className="mt-8 pt-6 border-t border-neutral-800 flex items-center gap-2 text-sm text-neutral-500">
                <span>{path.footer}</span>
                <ArrowUpRight size={15} />
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="mt-8 rounded-2xl border border-neutral-800 px-7 py-8 sm:px-10 sm:py-9 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <div>
          <span className="text-neutral-500 text-xs tracking-[0.2em] uppercase">
            {aviationDevelopment.closing.eyebrow}
          </span>

          <p className="mt-3 text-white text-lg sm:text-xl leading-relaxed max-w-3xl">
            {aviationDevelopment.closing.description}
          </p>
        </div>

        <span className="shrink-0 text-neutral-500">
          <ArrowUpRight size={22} strokeWidth={1.4} />
        </span>
      </motion.div>
    </section>
  );
}
