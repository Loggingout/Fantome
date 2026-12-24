
import { motion } from "framer-motion";
import AboutTrustImage from "../../../../../assets/GSD-UpsideDown.jpg";
import { aboutTrustStats } from "../../../data/about.data";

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

const statReveal = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: index * 0.1,
      ease: [0.42, 0, 0.58, 1],
    },
  }),
};

export default function AboutTrustSection() {
  return (
    <section className="relative isolate w-full overflow-hidden py-14 sm:py-20">
      {/* Full-width background image */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src={AboutTrustImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover blur-[2px]"
        />
      </div>

      {/* Background overlays */}
      <div className="absolute inset-0 -z-10 bg-neutral-950/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-950/65 via-neutral-950/45 to-neutral-950/80" />

      <motion.div
        className="
          relative mx-auto w-[calc(100%-2rem)] max-w-6xl
          overflow-hidden
          rounded-3xl
          border border-white/20
          bg-white/[0.08]
          px-5 py-9
          shadow-[0_8px_40px_rgba(0,0,0,0.25)]
          backdrop-blur-2xl
          sm:w-[calc(100%-3rem)]
          sm:px-8 sm:py-12
          lg:px-10 lg:py-14
        "
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        {/* Glass reflections and highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.13] via-transparent to-white/[0.02]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />

        <div className="relative z-10 max-w-2xl">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-300">
            The Way We Work
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Relaxed atmosphere.
            <span className="block text-neutral-300">
              Exceptional work.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-relaxed text-neutral-200 sm:text-base">
            We believe great work doesn't require a rigid atmosphere. At
            Fantome Technologies, we value a laid-back environment where
            people can be themselves, bring their ideas forward, and take
            pride in what they create. The expectations remain high:
            thoughtful work, attention to detail, and a genuine passion for
            protecting the needs and interests of the people who rely on our
            products.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-neutral-200 sm:text-base">
            We take what we do seriously without taking ourselves too
            seriously. At the end of the day, we believe in getting the job
            done and doing it right.
          </p>
        </div>

        <div className="relative z-10 mt-10 border-t border-white/20 pt-8 sm:mt-12 sm:pt-10">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-6">
            {aboutTrustStats.map(({ value, label }, index) => (
              <motion.div
                key={label}
                className="min-w-0"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={statReveal}
                custom={index}
              >
                <p className="break-words text-2xl font-bold text-white sm:text-3xl">
                  {value}
                </p>

                <p className="mt-2 text-xs text-neutral-300 sm:text-sm">
                  {label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
