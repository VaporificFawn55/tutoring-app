"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getPublishedLessons } from "@/lib/lessons";
import type { Lesson } from "@/lib/types";
import { LessonTiles } from "@/components/LessonTiles";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingState } from "@/components/ui/LoadingState";

export default function StudentLessonsPage() {
  const router = useRouter();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLessons(await getPublishedLessons());
      setLoading(false);
    }
    load();
  }, []);

  if (loading)
    return (
      <Container width="narrow">
        <LoadingState />
      </Container>
    );

  return (
    <Container width="default">
      <h1 className="mb-6 text-2xl font-semibold text-ink">Lessons</h1>
      {lessons.length === 0 ? (
        <EmptyState title="No lessons yet." />
      ) : (
        <LessonTiles
          lessons={lessons}
          onOpen={(id) => router.push(`/student/lessons/${id}`)}
        />
      )}
    </Container>
  );
}
