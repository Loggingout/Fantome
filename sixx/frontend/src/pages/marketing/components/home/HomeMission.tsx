
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import MissionImage from "../../../../assets/UpsideDown.jpg";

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

const missionPrinciples = [
  "Build for the Consumer.",
  "Scale for the Consumer.",
  "Listen to the Consumer.",
];

export default function HomeMission() {
  return (
    <section className="relative isolate w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={MissionImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover blur-[2px]"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/75" />

        {/* Subtle Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/30 via-transparent to-neutral-950/50" />
      </div>

      {/* Mission Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <motion.div
          className="
            relative
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            bg-neutral-950/35
            px-5
            py-10
            backdrop-blur-sm
            sm:rounded-3xl
            sm:px-10
            sm:py-12
            md:px-12
            md:py-14
          "
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <div className="relative z-10 max-w-4xl">
            <span className="text-xs uppercase tracking-widest text-neutral-400">
              Our Mission
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
              Technology Should Move People{" "}
              <span className="text-neutral-400">Forward.</span>
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-neutral-300 sm:mt-6 sm:text-base">
              We believe meaningful technology starts with understanding the
              people it serves. Our responsibility extends beyond launching
              products. It means creating experiences people can rely on,
              maintaining what we've built, and making thoughtful decisions
              about what comes next.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-4">
              {missionPrinciples.map((principle, index) => (
                <div key={principle} className="min-w-0">
                  <span className="text-xs font-medium text-neutral-500">
                    0{index + 1}
                  </span>

                  <p className="mt-2 text-sm font-medium leading-relaxed text-neutral-200 sm:text-base">
                    {principle}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/the-mission"
              className="
                mt-8
                inline-flex
                min-h-11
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
                hover:border-white/30
                hover:bg-white/15
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-neutral-300
              "
            >
              Discover Our Mission
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
