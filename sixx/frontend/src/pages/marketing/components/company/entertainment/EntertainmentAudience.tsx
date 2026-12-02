
import { motion } from "framer-motion";
import {
  Users,
  Clapperboard,
  Building2,
  BriefcaseBusiness,
} from "lucide-react";

import { entertainmentAudience } from "../../../data/entertainment.data";

const icons = {
  Users,
  Clapperboard,
  Building2,
  BriefcaseBusiness,
};

export default function EntertainmentAudience() {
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
            {entertainmentAudience.eyebrow}
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            {entertainmentAudience.title}
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            {entertainmentAudience.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {entertainmentAudience.groups.map((group, index) => {
            const Icon = icons[group.icon as keyof typeof icons];

            return (
              <motion.article
                key={group.number}
                className="group rounded-2xl border border-neutral-800 bg-neutral-950/70 p-7 transition-colors duration-300 hover:border-neutral-700 sm:p-9"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <div className="mb-10 flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-300 transition-colors group-hover:border-neutral-700 group-hover:text-white">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <span className="text-xs tracking-[0.2em] text-neutral-600">
                    {group.number}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  {group.title}
                </h3>

                <p className="mt-4 max-w-lg leading-relaxed text-neutral-400">
                  {group.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        <motion.p
          className="mt-12 max-w-3xl border-l border-neutral-700 pl-5 text-sm leading-relaxed text-neutral-500 sm:text-base"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          {entertainmentAudience.closingStatement}
        </motion.p>
      </div>
    </section>
  );
}
