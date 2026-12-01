"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { usePublishedLessons } from "@/contexts/PublishedLessonsContext";
import { LessonReader } from "@/components/LessonReader";
import { Container } from "@/components/ui/Container";
import { LoadingState } from "@/components/ui/LoadingState";

export default function LessonReaderPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { lessons, failed } = usePublishedLessons();
  const lesson = lessons?.find((l) => l.id === id);

  // Unpublished or unknown lessons go back to the list, which also reports a
  // failed load.
  const unavailable = failed || (lessons !== null && !lesson);
  useEffect(() => {
    if (unavailable) router.replace("/student/lessons");
  }, [unavailable, router]);

  if (!lessons || !lesson)
    return (
      <Container width="wide">
        <LoadingState />
      </Container>
    );

  // Keyed so code boxes and their output start fresh on each topic.
  return <LessonReader key={lesson.id} lesson={lesson} lessons={lessons} />;
}
