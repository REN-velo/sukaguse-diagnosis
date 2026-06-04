import type { ReactNode } from "react";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-[28px] border-4 border-neutral-900 bg-white p-5 shadow-soft">
      <h2 className="mb-3 text-xl font-black">{title}</h2>
      <div className="leading-relaxed text-neutral-800">{children}</div>
    </section>
  );
}
