"use client";

import { useMemo, useState } from "react";
import { getCompatibility } from "@/lib/scoring";
import { typeOrder, typeProfiles, type TypeKey } from "@/data/types";

export default function CompatibilityPage() {
  const [mine, setMine] = useState<TypeKey>("fire");
  const [theirs, setTheirs] = useState<TypeKey>("water");
  const a = typeProfiles[mine];
  const b = typeProfiles[theirs];
  const result = useMemo(() => getCompatibility(mine, theirs, a.goodMatches, a.cautionMatches), [mine, theirs, a.goodMatches, a.cautionMatches]);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 md:py-12">
      <div className="text-center">
        <h1 className="text-4xl font-black md:text-5xl">相性診断</h1>
        <p className="mt-3 font-bold text-neutral-700">自分と相手のタイプを選ぶと、関係のクセがわかります。</p>
      </div>

      <section className="mt-8 rounded-[36px] border-4 border-neutral-900 bg-white p-6 shadow-soft">
        <div className="grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="font-black">自分のタイプ</span>
            <select value={mine} onChange={(e) => setMine(e.target.value as TypeKey)} className="mt-2 w-full rounded-2xl border-4 border-neutral-900 bg-[#fff8ea] p-3 font-bold">
              {typeOrder.map((key) => <option key={key} value={key}>{typeProfiles[key].name} / {typeProfiles[key].characterName}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="font-black">相手のタイプ</span>
            <select value={theirs} onChange={(e) => setTheirs(e.target.value as TypeKey)} className="mt-2 w-full rounded-2xl border-4 border-neutral-900 bg-[#fff8ea] p-3 font-bold">
              {typeOrder.map((key) => <option key={key} value={key}>{typeProfiles[key].name} / {typeProfiles[key].characterName}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="mt-6 rounded-[36px] border-4 border-neutral-900 bg-white p-6 shadow-soft">
        <div className="grid items-center gap-5 md:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-[28px] p-4 text-center" style={{ background: a.bg }}>
            <img src={a.image} alt={a.name} className="mx-auto h-36 w-36 object-contain" />
            <p className="mt-2 text-xl font-black">{a.name}</p>
            <p className="font-bold text-neutral-700">{a.characterName}</p>
          </div>
          <div className="text-center text-4xl font-black">×</div>
          <div className="rounded-[28px] p-4 text-center" style={{ background: b.bg }}>
            <img src={b.image} alt={b.name} className="mx-auto h-36 w-36 object-contain" />
            <p className="mt-2 text-xl font-black">{b.name}</p>
            <p className="font-bold text-neutral-700">{b.characterName}</p>
          </div>
        </div>
        <div className="mt-6 rounded-[28px] bg-[#fff8ea] p-5">
          <p className="text-3xl font-black">{result.label}</p>
          <p className="mt-3 text-lg font-bold leading-relaxed">{result.tone}</p>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] border-4 border-neutral-900 p-4">
            <p className="font-black">仲良くなる理由</p>
            <p className="mt-2 leading-relaxed">{a.name}の「{a.essence}」と、{b.name}の「{b.essence}」がかみ合うと、お互いの見え方が広がります。</p>
          </div>
          <div className="rounded-[24px] border-4 border-neutral-900 p-4">
            <p className="font-black">長続きのコツ</p>
            <p className="mt-2 leading-relaxed">相手を自分と同じにしようとせず、違うクセを「役割の違い」として見ること。</p>
          </div>
        </div>
      </section>
    </main>
  );
}
