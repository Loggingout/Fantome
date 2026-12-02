import type { ReactNode } from "react";

interface PolicySectionProps {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export default function PolicySection({
  id,
  title,
  description,
  children,
}: PolicySectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-28 border-b border-neutral-800/80 py-9 first:pt-0 last:border-b-0"
    >
      <div className="mb-5">
        <h2
          id={`${id}-heading`}
          className="text-xl font-semibold tracking-tight text-white sm:text-2xl"
        >
          {title}
        </h2>

        {description && (
          <p className="mt-3 text-sm leading-7 text-neutral-500">
            {description}
          </p>
        )}
      </div>

      <div className="text-sm leading-8 text-neutral-400 sm:text-[15px]">
        {children}
      </div>
    </section>
  );
}