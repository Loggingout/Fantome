
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { missionClosing } from "../../../data/mission.data";
import missionClosingBackground from "../../../../../assets/Upside-Down-Outer-Body.jpg";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.42, 0, 0.58, 1],
    },
  },
};

export default function MissionClosing() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-20 pb-24 sm:px-8 lg:py-24">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
      >
        <img
          src={missionClosingBackground}
          alt=""
          className="h-full w-full scale-105 object-cover object-center blur-[2px]"
        />
      </div>

      {/* Dark overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-neutral-950/80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950 via-neutral-950/50 to-neutral-950"
      />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          className="
            rounded-3xl
            border
            border-white/15
            bg-neutral-900/60
            px-6
            py-12
            text-center
            shadow-2xl
            shadow-black/20
            backdrop-blur-xl
            sm:px-12
            sm:py-14
          "
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <span className="text-xs uppercase tracking-widest text-neutral-400">
            {missionClosing.eyebrow}
          </span>

          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            {missionClosing.title}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            {missionClosing.description}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/ecosystem"
              className="
                inline-flex
                min-h-12
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-white/15
                bg-white/10
                px-5
                py-3
                text-sm
                font-medium
                text-white
                transition-all
                duration-300
                hover:border-white/25
                hover:bg-white/15
                sm:w-auto
              "
            >
              Explore the Ecosystem
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              to="/platforms"
              className="
                inline-flex
                min-h-12
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-white/10
                bg-transparent
                px-5
                py-3
                text-sm
                font-medium
                text-neutral-300
                transition-all
                duration-300
                hover:border-white/20
                hover:bg-white/[0.04]
                hover:text-white
                sm:w-auto
              "
            >
              View Platforms
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
