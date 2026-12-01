"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getPublishedLessons } from "@/lib/lessons";
import type { Lesson } from "@/lib/types";

interface PublishedLessons {
  /** null until loaded. */
  lessons: Lesson[] | null;
  failed: boolean;
}

const PublishedLessonsContext = createContext<PublishedLessons>({
  lessons: null,
  failed: false,
});

/** Loads the published lessons once for the whole lessons section, so moving
 * between topics doesn't reload the topic menu. */
export function PublishedLessonsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PublishedLessons>({
    lessons: null,
    failed: false,
  });

  useEffect(() => {
    getPublishedLessons().then(
      (lessons) => setState({ lessons, failed: false }),
      () => setState({ lessons: null, failed: true }),
    );
  }, []);

  return (
    <PublishedLessonsContext.Provider value={state}>
      {children}
    </PublishedLessonsContext.Provider>
  );
}

export function usePublishedLessons() {
  return useContext(PublishedLessonsContext);
}
