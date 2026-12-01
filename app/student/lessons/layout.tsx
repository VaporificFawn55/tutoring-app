import { PublishedLessonsProvider } from "@/contexts/PublishedLessonsContext";

export default function LessonsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PublishedLessonsProvider>{children}</PublishedLessonsProvider>;
}
