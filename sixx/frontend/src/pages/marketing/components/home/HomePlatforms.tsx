
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { platforms } from "../../data/platform.data";
import { trackPlatformLinkClick } from "../../../../utils/websiteAnalytics";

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

const cardReveal = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.1,
      ease: [0.42, 0, 0.58, 1],
    },
  }),
};

export default function HomePlatforms() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <motion.div
        className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeUp}
      >
        <div className="w-full max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-neutral-500">
            Our Portfolio
          </span>

          <h2 className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-3xl md:text-4xl">
            Technology in Action.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            Explore the platforms that make up the Fantome Technologies
            ecosystem, spanning entertainment and aviation.
          </p>
        </div>

        <Link
          to="/platforms"
          className="
            inline-flex
            w-fit
            min-h-11
            items-center
            gap-2
            rounded-lg
            text-sm
            font-medium
            text-neutral-300
            transition-colors
            hover:text-white
            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-neutral-400
          "
        >
          View All Platforms
          <ArrowUpRight className="h-4 w-4 shrink-0" />
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        {platforms.slice(0, 2).map(
          (
            {
              name,
              description,
              status,
              category,
              id,
              icon: Icon,
              url,
              external,
            },
            index,
          ) => {
            const content = (
              <div
                className="
                  group
                  relative
                  h-full
                  overflow-hidden
                  rounded-2xl
                  border
                  border-neutral-800
                  bg-neutral-900
                  p-5
                  transition-all
                  duration-300
                  hover:border-neutral-700
                  sm:p-7
                "
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-neutral-700
                      bg-neutral-800
                      sm:h-12
                      sm:w-12
                    "
                  >
                    <Icon className="h-5 w-5 text-neutral-300" />
                  </div>

                  <span className="max-w-[60%] whitespace-normal break-words rounded-full border border-neutral-800 bg-neutral-950 px-3 py-1 text-center text-[11px] text-neutral-500 sm:text-xs">
                    {status}
                  </span>
                </div>

                <p className="mt-6 text-[11px] uppercase tracking-widest text-neutral-500 sm:mt-7 sm:text-xs">
                  {category}
                </p>

                <h3 className="mt-2 break-words text-lg font-semibold text-white sm:text-xl">
                  {name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  {description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm text-neutral-300 transition-colors group-hover:text-white sm:mt-7">
                  Discover Platform
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            );

            return (
              <motion.div
                key={name}
                className="h-full min-w-0"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardReveal}
                custom={index}
              >
                {external ? (
                  <a
                    href={url}
                    onClick={() => trackPlatformLinkClick({ id, url })}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${name}`}
                    className="block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400"
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    to={url}
                    aria-label={`View ${name}`}
                    onClick={() => trackPlatformLinkClick({ id, url })}
                    className="block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400"
                  >
                    {content}
                  </Link>
                )}
              </motion.div>
            );
          },
        )}
      </div>
    </section>
  );
}
