import { Suspense } from "react";
import { ResultClient } from "./ResultClient";

export default function ResultPage() {
  return (
    <Suspense fallback={<main className="mx-auto max-w-4xl px-4 py-8">読み込み中...</main>}>
      <ResultClient />
    </Suspense>
  );
}
