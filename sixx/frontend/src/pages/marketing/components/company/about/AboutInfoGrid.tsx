
import { motion } from "framer-motion";
import { aboutInfoItems } from "../../../data/about.data";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: index * 0.1,
      ease: [0.42, 0, 0.58, 1],
    },
  }),
};

export default function AboutInfoGrid() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      {/* Section Heading */}
      <motion.div
        className="mb-10 max-w-2xl sm:mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
          At a Glance
        </span>

        <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
          Inside Fantome Technologies
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
          A look at the company, what we build, and the direction behind the
          Fantome Technologies ecosystem.
        </p>
      </motion.div>

      {/* Information Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {aboutInfoItems.map(({ icon: Icon, title, text }, index) => (
          <motion.article
            key={title}
            className="
              group
              relative
              h-full
              min-w-0
              overflow-hidden
              rounded-2xl
              border
              border-neutral-800
              bg-neutral-900/80
              p-5
              transition-all
              duration-300
              hover:border-neutral-700
              hover:bg-neutral-900
              sm:p-6
              lg:p-7
            "
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            custom={index}
          >
            {/* Hover Accent */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-500 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="flex min-w-0 items-start gap-3 sm:gap-4">
              {/* Icon */}
              <span
                className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-neutral-700
                  bg-neutral-800
                  sm:h-11
                  sm:w-11
                "
              >
                <Icon className="h-5 w-5 text-neutral-300" />
              </span>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold tracking-wide text-white sm:text-lg">
                  {title}
                </h3>

                <div className="mt-3 space-y-4 text-sm leading-7 text-neutral-400">
                  {text.split(/\n\s*\n/).map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph.trim()}</p>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
