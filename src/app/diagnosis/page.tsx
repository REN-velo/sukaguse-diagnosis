"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/data/questions";
import { calculateResult, type AnswerMap } from "@/lib/scoring";
import type { TypeKey } from "@/data/types";

export default function DiagnosisPage() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const current = questions[index];
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / questions.length) * 100);

  const canFinish = answeredCount === questions.length;

  const currentAnswer = answers[current.id];

  const selectAnswer = (type: TypeKey) => {
    const next = { ...answers, [current.id]: type };
    setAnswers(next);
    if (index < questions.length - 1) {
      setTimeout(() => setIndex((v) => v + 1), 120);
    }
  };

  const result = useMemo(() => (canFinish ? calculateResult(answers) : null), [answers, canFinish]);

  const finish = () => {
    const finalResult = result ?? calculateResult(answers);
    router.push(`/result?type=${finalResult.type}&sub=${finalResult.sub}`);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 md:py-12">
      <div className="mb-6 rounded-full border-4 border-neutral-900 bg-white p-2 shadow-soft">
        <div className="h-4 rounded-full bg-[#ffe8b5]">
          <div className="h-4 rounded-full bg-neutral-950 transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <section className="rounded-[34px] border-4 border-neutral-900 bg-white p-6 shadow-soft md:p-8">
        <p className="text-sm font-black text-neutral-500">QUESTION {current.id} / {questions.length}</p>
        <h1 className="mt-3 text-2xl font-black leading-relaxed md:text-3xl">{current.text}</h1>
        <div className="mt-6 grid gap-3">
          {current.options.map((option, optionIndex) => {
            const active = currentAnswer === option.type;
            return (
              <button
                key={`${current.id}-${option.type}-${optionIndex}`}
                onClick={() => selectAnswer(option.type)}
                className={`rounded-[22px] border-4 px-5 py-4 text-left font-bold leading-relaxed transition hover:-translate-y-1 ${
                  active ? "border-neutral-950 bg-neutral-950 text-white" : "border-neutral-900 bg-[#fff8ea]"
                }`}
              >
                <span className="mr-2 font-black">{String.fromCharCode(65 + optionIndex)}.</span>
                {option.text}
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          onClick={() => setIndex((v) => Math.max(0, v - 1))}
          disabled={index === 0}
          className="rounded-full border-4 border-neutral-900 bg-white px-5 py-3 font-black disabled:cursor-not-allowed disabled:opacity-40"
        >
          戻る
        </button>
        <div className="flex gap-2">
          {questions.map((q, i) => (
            <button
              key={q.id}
              onClick={() => setIndex(i)}
              className={`h-3 w-3 rounded-full border-2 border-neutral-900 ${answers[q.id] ? "bg-neutral-950" : "bg-white"}`}
              aria-label={`質問${q.id}へ`}
            />
          ))}
        </div>
        {canFinish ? (
          <button onClick={finish} className="rounded-full border-4 border-neutral-900 bg-neutral-950 px-5 py-3 font-black text-white shadow-soft">
            結果を見る
          </button>
        ) : (
          <button
            onClick={() => setIndex((v) => Math.min(questions.length - 1, v + 1))}
            disabled={index === questions.length - 1}
            className="rounded-full border-4 border-neutral-900 bg-white px-5 py-3 font-black disabled:cursor-not-allowed disabled:opacity-40"
          >
            次へ
          </button>
        )}
      </div>
    </main>
  );
}
