
import { motion } from "framer-motion";
import ecosystemHeroBackground from "../../../../assets/Oversight-Of-The-World.jpg";

export default function EcosystemHero() {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
      >
        <img
          src={ecosystemHeroBackground}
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
        className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/40 via-neutral-950/50 to-neutral-950"
      />

      {/* Ambient lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[65vh] max-w-7xl items-center px-5 py-24 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-neutral-300"
          >
            Fantome Technologies
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            Our Ecosystem
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-2xl text-base leading-8 text-neutral-300 sm:text-lg lg:text-xl"
          >
            Explore the industries, technologies, and platforms that make up
            the Fantome Technologies ecosystem.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
