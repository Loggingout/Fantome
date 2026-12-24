
import { motion } from "framer-motion";

import AboutHeroImage from "../../../../../assets/GetShitDone.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.42, 0, 0.58, 1],
    },
  },
};

export default function AboutHero() {
  return (
    <section className="relative isolate flex min-h-[480px] w-full items-center justify-center overflow-hidden sm:min-h-[540px] lg:min-h-[600px]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={AboutHeroImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover blur-[2px]"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/40 via-transparent to-neutral-950" />
      </div>

      {/* Hero Content */}
      <motion.div
        className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-28 text-center sm:px-6 sm:pb-20 sm:pt-32"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <span className="mb-5 inline-block max-w-full rounded-full border border-white/15 bg-neutral-900/50 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-neutral-300 backdrop-blur-sm sm:text-xs">
          About Fantome Technologies
        </span>

        <h1 className="mx-auto mb-6 max-w-5xl break-words text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Building the{" "}
          <span className="font-normal italic text-neutral-300">
            Ecosystem
          </span>
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg md:text-xl">
          Fantome Technologies builds, operates, and scales technology products
          designed around the people who use them.
        </p>

        <div className="mx-auto mt-10 h-px w-16 bg-white/30 sm:mt-12" />
      </motion.div>
    </section>
  );
}
