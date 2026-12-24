
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ClipboardList,
  Layers3,
  ShieldCheck,
  X,
} from "lucide-react";

const applicationSteps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Tell us about your business",
    description:
      "Share your business information, advertising goals, budget, and the audience you want to reach.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Choose your platforms",
    description:
      "Request advertising access to the individual platforms that align with your campaign.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Application review",
    description:
      "Our team reviews each platform request independently based on suitability and availability.",
  },
];

const budgetOptions = [
  "$500 - $1,000",
  "$1,000 - $2,500",
  "$2,500 - $5,000",
  "$5,000 - $10,000",
  "$10,000 - $15,000",
  "$15,000 - $20,000",
  "$20,000+",
];

const AdvertisementInquiry = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Connect this form to the advertising application API when available.
  };

  return (
    <>
      <section
        id="advertisement-inquiry"
        className="relative isolate overflow-hidden bg-neutral-950 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-20 -z-10 h-[400px] w-[400px] rounded-full bg-violet-500/[0.07] blur-[130px]"
        />

        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">
            {/* Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-neutral-500" />
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-400">
                  Get Started
                </span>
              </div>

              <h2 className="font-serif text-4xl leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Let's put your
                <span className="block text-neutral-500">
                  brand in motion.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-neutral-400">
                Every advertising partnership starts with understanding your
                business and what you want to accomplish. Apply for advertising
                access and tell us where you'd like your brand to appear.
              </p>

              <div className="mt-10 space-y-7">
                {applicationSteps.map((step) => {
                  const Icon = step.icon;

                  return (
                    <div key={step.number} className="flex gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                        <Icon className="h-5 w-5 text-neutral-300" />
                      </div>

                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-3">
                          <span className="text-[10px] font-semibold tracking-[0.15em] text-neutral-600">
                            {step.number}
                          </span>
                          <h3 className="text-sm font-semibold text-white sm:text-base">
                            {step.title}
                          </h3>
                        </div>

                        <p className="max-w-md text-sm leading-7 text-neutral-500">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Advertiser access */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-white/[0.06] to-transparent blur-xl" />

              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/80 p-7 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-10 lg:p-12">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                  Advertiser Access
                </span>

                <h3 className="mt-4 max-w-lg font-serif text-3xl leading-tight text-white sm:text-4xl">
                  Your advertising starts here.
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-400">
                  Whether you're an existing advertiser or exploring
                  opportunities across our platforms, we've made it easy to
                  get started.
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="/advertiser/login"
                    className="group flex min-h-13 flex-1 items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Login
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="group flex min-h-13 flex-1 items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-xs leading-6 text-neutral-500">
                    New advertisers must submit an application. Access to
                    advertising services is subject to review and approval by
                    Fantome Technologies.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Application modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 px-4 py-8 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setIsModalOpen(false);
              }
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="advertisement-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-2xl shadow-black/40"
            >
              <div className="flex items-start justify-between gap-5 border-b border-white/10 px-6 py-7 sm:px-9">
                <div>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                    Advertising Application
                  </span>

                  <h3
                    id="advertisement-modal-title"
                    className="mt-3 font-serif text-3xl text-white sm:text-4xl"
                  >
                    Tell us about your business.
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-7 text-neutral-400">
                    Start by sharing a few details. Our team will use this
                    information to understand your advertising requirements.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close application form"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 px-6 py-7 sm:px-9 sm:py-9">
                <div>
                  <label
                    htmlFor="businessName"
                    className="mb-2 block text-sm font-medium text-neutral-300"
                  >
                    Business Name
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    placeholder="Enter your business name"
                    required
                    className="min-h-12 w-full rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-neutral-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="businessEmail"
                    className="mb-2 block text-sm font-medium text-neutral-300"
                  >
                    Business Email
                  </label>
                  <input
                    id="businessEmail"
                    name="businessEmail"
                    type="email"
                    placeholder="you@business.com"
                    required
                    className="min-h-12 w-full rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-neutral-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="productCategory"
                    className="mb-2 block text-sm font-medium text-neutral-300"
                  >
                    Product Category
                  </label>
                  <input
                    id="productCategory"
                    name="productCategory"
                    type="text"
                    placeholder="Enter your product category"
                    required
                    className="min-h-12 w-full rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-neutral-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="advertisingBudget"
                    className="mb-2 block text-sm font-medium text-neutral-300"
                  >
                    Estimated Advertising Budget
                  </label>
                  <select
                    id="advertisingBudget"
                    name="advertisingBudget"
                    required
                    defaultValue=""
                    className="min-h-12 w-full appearance-none rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-neutral-500"
                  >
                    <option value="" disabled>
                      Select your estimated budget
                    </option>
                    {budgetOptions.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                  <p className="mt-2 text-xs leading-5 text-neutral-500">
                    Choose the approximate amount you plan to allocate to
                    advertising.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <button
                    type="submit"
                    className="group flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200"
                  >
                    Continue Application
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <p className="mt-4 text-center text-xs leading-6 text-neutral-500">
                    Submitting an application does not guarantee approval or
                    automatically create an advertiser account.
                  </p>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AdvertisementInquiry;
