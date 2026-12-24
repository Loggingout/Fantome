
import { motion } from "framer-motion";
import ecosystemBackground from "../../../../assets/Upside-Down-OSOTW.jpg";

export default function EcosystemVision() {
  return (
    <section className="relative isolate flex min-h-[540px] items-center justify-center overflow-hidden px-5 py-28 text-center sm:px-8 sm:py-32 lg:min-h-[600px]">
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
      >
        <img
          src={ecosystemBackground}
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

      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-300">
            Our Direction
          </p>

          <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Technology With Purpose.
            <span className="mt-2 block text-neutral-400">
              Opportunities Without Limits.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-neutral-300 sm:text-lg">
            The Fantome Technologies ecosystem brings together independent
            platforms, ideas, and technology under one larger vision. Each
            product creates opportunities to explore new possibilities,
            solve meaningful problems, and shape what comes next.
          </p>

          <div className="mx-auto mt-12 h-px w-16 bg-white/30" />
        </motion.div>
      </div>
    </section>
  );
}
