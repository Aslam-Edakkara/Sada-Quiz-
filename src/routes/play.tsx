import { createFileRoute } from "@tanstack/react-router";
import { QuizGame } from "@/components/QuizGame";

export const Route = createFileRoute("/play")({
  head: () => ({
    meta: [
      { title: "Play — SADA Students Union Quiz" },
      { name: "description", content: "Play the SADA Malayalam quiz. 100 questions, win up to 100 lollipops." },
      { property: "og:title", content: "Play — SADA Quiz" },
      { property: "og:description", content: "Live Malayalam quiz gameplay." },
    ],
  }),
  component: QuizGame,
});
