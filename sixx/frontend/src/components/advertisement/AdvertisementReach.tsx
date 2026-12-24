
import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, Globe2, Users } from "lucide-react";
import ACCLogo from "../../assets/partners/ACC.png";
import IITNewsLogo from "../../assets/partners/IITNews.png";
import TenLogo from "../../assets/partners/Ten.jpg";

const partnerLogos = [
  { name: "ACC", src: ACCLogo },
  { name: "Is It True News", src: IITNewsLogo },
  { name: "Ten", src: TenLogo },
];

const AdvertisementReach = () => {
  return (
    <section
      id="advertisement-reach"
      className="relative isolate overflow-hidden border-b border-white/[0.06] bg-neutral-950 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-sky-500/[0.06] blur-[120px]"
      />

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-neutral-500" />
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-400">
                Audience & Reach
              </span>
            </div>

            <h2 className="max-w-xl font-serif text-4xl leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              More than placements.
              <span className="block text-neutral-500">
                An ecosystem of audiences.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-neutral-400">
              Fantome Technologies brings together independent platforms
              serving different audiences and interests. Advertising
              opportunities are considered individually, helping businesses
              find the environments that best align with their goals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
                <Users className="h-5 w-5 text-neutral-300" />
              </div>

              <p className="mt-7 font-serif text-4xl text-white sm:text-5xl">
                60k
              </p>

              <p className="mt-3 text-sm font-medium text-neutral-300">
                Combined audience
              </p>

              <p className="mt-2 text-xs leading-6 text-neutral-500">
                Verified audience figures will be displayed here.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
                <Globe2 className="h-5 w-5 text-neutral-300" />
              </div>

              <p className="mt-7 font-serif text-4xl text-white sm:text-5xl">
                2
              </p>

              <p className="mt-3 text-sm font-medium text-neutral-300">
                Active categories
              </p>

              <p className="mt-2 text-xs leading-6 text-neutral-500">
                Entertainment and Aviation.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-6 sm:p-7 sm:col-span-2">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
                    <BarChart3 className="h-5 w-5 text-neutral-300" />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-white">
                      Advertising opportunities
                    </p>
                    <p className="mt-2 max-w-lg text-xs leading-6 text-neutral-500">
                      Explore platform-specific opportunities and request
                      access to the placements that fit your campaign.
                    </p>
                  </div>
                </div>

                <a
                  href="#advertisement-inquiry"
                  className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-white transition-colors hover:text-neutral-300"
                >
                  Explore opportunities
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Partner logo marquee */}
      <div className="mx-auto mt-24 max-w-7xl sm:mt-28">
        <div className="mb-8 flex flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
              Our Network
            </p>
            <h3 className="mt-2 font-serif text-2xl text-white sm:text-3xl">
              Connected through partnerships.
            </h3>
          </div>

          <p className="max-w-sm text-xs leading-6 text-neutral-500">
            A growing network of platforms, brands, and partners.
          </p>
        </div>

        <div className="relative overflow-hidden border-y border-white/[0.07] py-8">
          {/* Side fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-neutral-950 to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-neutral-950 to-transparent sm:w-24" />

          <div className="partner-marquee flex w-max items-center">
            {[0, 1].map((group) => (
              <div
                key={group}
                aria-hidden={group === 1}
                className="flex shrink-0 items-center gap-12 pr-12 sm:gap-20 sm:pr-20"
              >
                {partnerLogos.map((partner) => (
                  <div
                    key={`${group}-${partner.name}`}
                    className="flex h-14 w-32 shrink-0 items-center justify-center sm:w-40"
                  >
                    <img
                      src={partner.src}
                      alt={group === 0 ? partner.name : ""}
                      loading="lazy"
                      className="max-h-12 max-w-full object-contain opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .partner-marquee {
          animation: partner-scroll 35s linear infinite;
        }

        .partner-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes partner-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .partner-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default AdvertisementReach;
