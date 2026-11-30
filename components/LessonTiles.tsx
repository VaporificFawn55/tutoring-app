import { Card } from "@/components/ui/Card";
import { groupLessons, UNGROUPED } from "@/lib/lessons";
import type { Lesson } from "@/lib/types";

/** The student's lesson library: one tile per topic, under group headings. */
export function LessonTiles({
  lessons,
  onOpen,
}: {
  lessons: Lesson[];
  onOpen: (id: string) => void;
}) {
  const groups = groupLessons(lessons);
  // A lone "Other" heading would only be noise when nothing is grouped.
  const showHeadings = groups.length > 1 || groups[0]?.name !== UNGROUPED;

  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <section key={group.name}>
          {showHeadings && (
            <h2 className="mb-3 text-lg font-semibold text-ink">{group.name}</h2>
          )}
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.lessons.map((l) => (
              <li key={l.id}>
                <Card
                  as="button"
                  interactive
                  onClick={() => onOpen(l.id)}
                  className="flex h-full w-full flex-col text-left"
                >
                  <span className="font-medium text-ink">{l.title}</span>
                  {l.summary && (
                    <span className="mt-0.5 text-sm text-ink-muted">{l.summary}</span>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
