
import { motion } from "framer-motion";
import {
  Building2,
  Users,
  UserRound,
  Plane,
} from "lucide-react";

import { aviationAudience } from "../../../data/aviation.data";

const icons = {
  Building2,
  Users,
  UserRound,
  Plane,
};

export default function AviationAudience() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        className="max-w-2xl mb-14"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-neutral-500 text-xs tracking-[0.2em] uppercase">
          {aviationAudience.eyebrow}
        </span>

        <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
          {aviationAudience.title}
        </h2>

        <p className="mt-6 text-neutral-400 text-lg leading-relaxed">
          {aviationAudience.description}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {aviationAudience.groups.map((group, index) => {
          const Icon = icons[group.icon as keyof typeof icons];

          return (
            <motion.div
              key={group.title}
              className="group p-7 sm:p-9 rounded-2xl border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900/80 hover:border-neutral-700 transition-all duration-300"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
            >
              <div className="flex items-center justify-between mb-9">
                <div className="w-11 h-11 rounded-xl border border-neutral-800 bg-neutral-900 flex items-center justify-center">
                  <Icon
                    size={20}
                    strokeWidth={1.5}
                    className="text-neutral-300"
                  />
                </div>

                <span className="text-xs tracking-widest text-neutral-600">
                  {group.number}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                {group.title}
              </h3>

              <p className="text-neutral-400 leading-relaxed">
                {group.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
