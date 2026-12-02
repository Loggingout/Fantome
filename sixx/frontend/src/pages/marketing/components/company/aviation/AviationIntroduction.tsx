
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { aviationIntroduction } from "../../../data/aviation.data";

export default function AviationIntroduction() {
  return (
    <motion.section
      className="max-w-6xl mx-auto px-6 py-20"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div>
          <span className="text-neutral-500 text-xs tracking-[0.2em] uppercase">
            {aviationIntroduction.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white">
            {aviationIntroduction.title}
          </h2>
        </div>

        <div className="space-y-6">
          <p className="text-neutral-400 text-lg leading-relaxed">
            {aviationIntroduction.description}
          </p>

          <p className="text-neutral-500 leading-relaxed">
            {aviationIntroduction.secondaryDescription}
          </p>

          <div className="pt-4 flex items-center gap-3 text-sm text-neutral-400">
            <span className="w-8 h-px bg-neutral-600" />
            <span>Purposeful Development. Meaningful Progress.</span>
            <ArrowUpRight size={16} className="text-neutral-500" />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
