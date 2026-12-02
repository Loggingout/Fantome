
import { motion } from "framer-motion";
import {
  Search,
  Target,
  RefreshCw,
} from "lucide-react";

import { aviationFuture } from "../../../data/aviation.data";

const icons = {
  Search,
  Target,
  RefreshCw,
};

export default function AviationFuture() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        className="max-w-3xl mx-auto text-center mb-16"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-neutral-500 text-xs tracking-[0.2em] uppercase">
          {aviationFuture.eyebrow}
        </span>

        <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
          {aviationFuture.title}
        </h2>

        <p className="mt-6 text-neutral-400 text-lg leading-relaxed">
          {aviationFuture.description}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {aviationFuture.priorities.map((priority, index) => {
          const Icon = icons[priority.icon as keyof typeof icons];

          return (
            <motion.div
              key={priority.number}
              className="border-t border-neutral-800 pt-7"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <div className="flex items-center justify-between mb-9">
                <Icon
                  size={23}
                  strokeWidth={1.4}
                  className="text-neutral-300"
                />

                <span className="text-xs tracking-widest text-neutral-600">
                  {priority.number}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {priority.title}
              </h3>

              <p className="text-neutral-400 leading-relaxed">
                {priority.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="mt-20 border border-neutral-800 rounded-2xl bg-neutral-900/30 px-7 py-12 sm:px-12 sm:py-16 text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-neutral-500 text-xs tracking-[0.2em] uppercase">
          {aviationFuture.closing.eyebrow}
        </span>

        <h3 className="mt-5 text-2xl sm:text-3xl md:text-4xl font-semibold text-white leading-tight max-w-3xl mx-auto">
          {aviationFuture.closing.title}
        </h3>

        <p className="mt-6 text-neutral-400 leading-relaxed max-w-2xl mx-auto">
          {aviationFuture.closing.description}
        </p>
      </motion.div>
    </section>
  );
}
