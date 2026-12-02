
import { motion } from "framer-motion";
import {
  Workflow,
  Accessibility,
  Compass,
  TrendingUp,
} from "lucide-react";

import { aviationApproach } from "../../../data/aviation.data";

const icons = {
  Workflow,
  Accessibility,
  Compass,
  TrendingUp,
};

export default function AviationApproach() {
  return (
    <section className="border-y border-neutral-800 bg-neutral-900/30">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          className="max-w-3xl mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-neutral-500 text-xs tracking-[0.2em] uppercase">
            {aviationApproach.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
            {aviationApproach.title}
          </h2>

          <p className="mt-6 text-neutral-400 text-lg leading-relaxed max-w-2xl">
            {aviationApproach.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {aviationApproach.principles.map((principle, index) => {
            const Icon = icons[principle.icon as keyof typeof icons];

            return (
              <motion.div
                key={principle.number}
                className="group flex gap-5 py-8 border-t border-neutral-800"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
              >
                <div className="shrink-0 w-12 h-12 rounded-xl border border-neutral-800 bg-neutral-950 flex items-center justify-center group-hover:border-neutral-700 transition-colors">
                  <Icon
                    size={21}
                    strokeWidth={1.5}
                    className="text-neutral-300"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs tracking-widest text-neutral-600">
                      {principle.number}
                    </span>

                    <h3 className="text-lg sm:text-xl font-semibold text-white">
                      {principle.title}
                    </h3>
                  </div>

                  <p className="text-neutral-400 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800">
          <p className="text-neutral-300 text-lg md:text-xl leading-relaxed max-w-4xl">
            {aviationApproach.closingStatement}
          </p>
        </div>
      </div>
    </section>
  );
}
