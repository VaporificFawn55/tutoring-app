"use client";

import { useEffect, useState } from "react";
import { cx } from "@/components/ui/cx";
import type { CheatSheetItem, LessonSection } from "@/lib/lessonText";

/** Links to each header in the lesson, highlighting the one being read. */
export function OnThisPage({ sections }: { sections: LessonSection[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const ids = sections.map((s) => s.id).join(" ");

  useEffect(() => {
    const list = ids.split(" ");
    function update() {
      // The last header that has reached the top of the window...
      let current = list[0];
      for (const id of list) {
        const header = document.getElementById(id);
        if (header && header.getBoundingClientRect().top <= 120) current = id;
      }
      // ...except at the very bottom, where short final sections can't reach it.
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
      setActiveId(atBottom ? list[list.length - 1] : current);
    }
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [ids]);

  if (!sections.length) return null;

  return (
    <nav aria-label="On this page">
      <h2 className="mb-1 text-xs font-bold text-ink-muted">On this page</h2>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={cx(
                "flex min-h-9 items-center text-sm",
                section.id === activeId
                  ? "font-semibold text-brand"
                  : "text-ink-muted hover:text-ink",
              )}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function CheatSheet({ items }: { items: CheatSheetItem[] }) {
  if (!items.length) return null;

  return (
    <section className="rounded-xl border border-border bg-surface p-5">
      <h2 className="mb-3 font-bold text-ink">Cheat sheet</h2>
      <dl className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex flex-wrap items-baseline gap-x-3">
            {item.code && (
              <dt className="min-w-10 break-all font-mono text-sm text-ink">
                {item.code}
              </dt>
            )}
            <dd className="text-sm text-ink-muted">{item.meaning}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
