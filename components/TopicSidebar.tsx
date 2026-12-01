"use client";

import { useState } from "react";
import Link from "next/link";
import { cx } from "@/components/ui/cx";
import { Input } from "@/components/ui/Input";
import { groupLessons, searchLessons } from "@/lib/lessons";
import type { Lesson } from "@/lib/types";

/** Topic menu beside a lesson: search, plus collapsible groups. */
export function TopicSidebar({
  lessons,
  currentId,
}: {
  lessons: Lesson[];
  currentId: string;
}) {
  const [query, setQuery] = useState("");
  // Small screens tuck the whole menu behind a button.
  const [menuOpen, setMenuOpen] = useState(false);
  // Starts with only the current topic's group open.
  const [openGroups, setOpenGroups] = useState<ReadonlySet<string>>(
    () =>
      new Set(
        groupLessons(lessons)
          .filter((g) => g.lessons.some((l) => l.id === currentId))
          .map((g) => g.name),
      ),
  );

  const searching = query.trim() !== "";
  const groups = groupLessons(searchLessons(lessons, query));

  function toggleGroup(name: string) {
    setOpenGroups((open) => {
      const next = new Set(open);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  }

  return (
    <nav
      aria-label="Topics"
      className="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto lg:pr-1"
    >
      <button
        type="button"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
        className="flex min-h-11 w-full items-center justify-between rounded-lg border border-border bg-surface px-4 font-semibold text-ink lg:hidden"
      >
        Browse topics
        <Chevron open={menuOpen} />
      </button>

      <div className={cx("mt-3 lg:mt-0 lg:block", !menuOpen && "hidden")}>
        <label
          htmlFor="topic-search"
          className="mb-1 block text-xs font-semibold text-ink-muted"
        >
          Find a topic
        </label>
        <Input
          id="topic-search"
          type="search"
          placeholder="Try: loops"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mb-3 min-h-11"
        />

        {groups.length === 0 && (
          <p className="px-2 text-sm text-ink-muted">No topics match.</p>
        )}

        {groups.map((group, i) => {
          // A search shows every match, whichever groups are open.
          const open = searching || openGroups.has(group.name);
          return (
            <div key={group.name} className={cx(i > 0 && "border-t border-border")}>
              <button
                type="button"
                aria-expanded={open}
                disabled={searching}
                onClick={() => toggleGroup(group.name)}
                className="flex min-h-11 w-full items-center justify-between gap-2 px-2 text-left text-sm font-bold text-ink"
              >
                {group.name}
                <Chevron open={open} />
              </button>
              {open && (
                <ul className="pb-2">
                  {group.lessons.map((l) => (
                    <li key={l.id}>
                      <Link
                        href={`/student/lessons/${l.id}`}
                        aria-current={l.id === currentId ? "page" : undefined}
                        className={cx(
                          "flex min-h-10 items-center rounded-lg px-3 text-sm",
                          l.id === currentId
                            ? "bg-brand font-semibold text-canvas"
                            : "text-ink-muted hover:bg-brand-soft hover:text-ink",
                        )}
                      >
                        {l.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      className={cx("h-4 w-4 shrink-0", !open && "-rotate-90")}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
