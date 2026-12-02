import { useEffect, useState } from "react";
import { List } from "lucide-react";

export interface PolicyNavigationItem {
  id: string;
  title: string;
}

interface PolicyTableOfContentsProps {
  items: PolicyNavigationItem[];
}

export default function PolicyTableOfContents({
  items,
}: PolicyTableOfContentsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (!items.length) return;

    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleSections.length) {
          setActiveId(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -70% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <aside className="min-w-0 h-fit lg:sticky lg:top-28">
      <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-5">
        <div className="mb-5 flex items-center gap-2">
          <List className="h-4 w-4 text-neutral-500" />

          <h2 className="text-sm font-semibold text-white">
            Table of Contents
          </h2>
        </div>

        <nav
          aria-label="Policy table of contents"
          className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {items.map((item, index) => {
            const isActive = activeId === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(item.id)}
                className={`
                  flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5
                  text-xs transition-all duration-200
                  lg:w-full
                  ${
                    isActive
                      ? "border border-neutral-700 bg-neutral-800 text-white"
                      : "border border-transparent text-neutral-500 hover:bg-neutral-800/60 hover:text-neutral-200"
                  }
                `}
              >
                <span
                  className={`text-[10px] tabular-nums ${
                    isActive ? "text-neutral-300" : "text-neutral-600"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                  <span className="whitespace-nowrap lg:whitespace-normal">{item.title}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}