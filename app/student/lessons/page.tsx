"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { usePublishedLessons } from "@/contexts/PublishedLessonsContext";
import { groupLessons } from "@/lib/lessons";
import { Alert } from "@/components/ui/Alert";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { LoadingState } from "@/components/ui/LoadingState";

/** The Lessons tab opens straight into the first topic in the topic menu. */
export default function StudentLessonsPage() {
  const router = useRouter();
  const { lessons, failed } = usePublishedLessons();
  const firstId = groupLessons(lessons ?? [])[0]?.lessons[0]?.id;

  // `replace`, so Back doesn't land here and bounce forward again.
  useEffect(() => {
    if (firstId) router.replace(`/student/lessons/${firstId}`);
  }, [firstId, router]);

  return (
    <Container width="narrow">
      {failed ? (
        <Alert tone="danger">
          Lessons didn&rsquo;t load. Refresh the page to try again.
        </Alert>
      ) : lessons?.length === 0 ? (
        <EmptyState title="No lessons yet." />
      ) : (
        <LoadingState />
      )}
    </Container>
  );
}
