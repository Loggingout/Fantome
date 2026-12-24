
import { motion } from "framer-motion";
import { missionHero } from "../../../data/mission.data";
import missionBackground from "../../../../../assets/Outer-Body.jpg";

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

export default function MissionHero() {
  return (
    <motion.section
      className="relative isolate flex min-h-[540px] items-center justify-center overflow-hidden px-5 py-28 text-center sm:px-8 sm:py-32 lg:min-h-[620px]"
      initial="hidden"
      animate="visible"
      variants={fadeUp}
    >
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
      >
        <img
          src={missionBackground}
          alt=""
          className="h-full w-full scale-105 object-cover object-center blur-[2px]"
        />
      </div>

      {/* Dark overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-neutral-950/75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/50 via-neutral-950/40 to-neutral-950"
      />

      <div className="mx-auto w-full max-w-6xl">
        <span className="mb-5 inline-block rounded-full border border-white/10 bg-neutral-900/60 px-4 py-1 text-xs uppercase tracking-widest text-neutral-300 backdrop-blur-md">
          {missionHero.eyebrow}
        </span>

        <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          {missionHero.title}
        </h1>

        <p className="mx-auto max-w-3xl text-base leading-relaxed text-neutral-300 sm:text-lg md:text-xl">
          {missionHero.description}
        </p>

        <div className="mx-auto mt-12 h-px w-16 bg-white/30" />
      </div>
    </motion.section>
  );
}
