"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Section } from "@/components/Section";
import { typeOrder, typeProfiles, type TypeKey } from "@/data/types";

function safeType(value: string | null, fallback: TypeKey): TypeKey {
  return value && typeOrder.includes(value as TypeKey) ? (value as TypeKey) : fallback;
}

export function ResultClient() {
  const params = useSearchParams();
  const typeKey = safeType(params.get("type"), "fire");
  const subKey = safeType(params.get("sub"), typeKey === "fire" ? "water" : "fire");
  const profile = typeProfiles[typeKey];
  const sub = typeProfiles[subKey];
  const shareText = `私は「${profile.name} / ${profile.characterName}」でした！\n${profile.catchphrase}\n#好かれグセ嫌われグセ診断`;
  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 md:py-12">
      <section className="overflow-hidden rounded-[36px] border-4 border-neutral-900 bg-white shadow-soft">
        <div className="p-6 text-center md:p-10" style={{ background: profile.bg }}>
          <p className="inline-block rounded-full border-4 border-neutral-900 bg-white px-4 py-1 text-sm font-black">あなたのメインタイプ</p>
          <img src={profile.image} alt={`${profile.name} ${profile.characterName}`} className="mx-auto mt-5 h-64 w-64 object-contain" />
          <h1 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">{profile.name}</h1>
          <p className="mt-1 text-xl font-black" style={{ color: profile.color }}>{profile.characterName}</p>
          <p className="mx-auto mt-4 max-w-xl text-xl font-black leading-relaxed">{profile.catchphrase}</p>
        </div>
        <div className="p-6 md:p-8">
          <p className="rounded-[24px] bg-[#fff8ea] p-5 text-lg font-bold leading-relaxed">{profile.personality}</p>
        </div>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Section title="好かれグセ">{profile.liked}</Section>
        <Section title="誤解されグセ">{profile.misunderstood}</Section>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <Section title="仕事・学校での特徴">{profile.work}</Section>
        <Section title="恋愛の特徴">{profile.love}</Section>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <Section title="得意なこと">
          <ul className="grid gap-2">{profile.goodAt.map((item) => <li key={item}>・{item}</li>)}</ul>
        </Section>
        <Section title="苦手なこと">
          <ul className="grid gap-2">{profile.weakAt.map((item) => <li key={item}>・{item}</li>)}</ul>
        </Section>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        <Section title="第一印象">{profile.firstImpression}</Section>
        <Section title="仲良くなると">{profile.afterClose}</Section>
        <Section title="LINE・SNSのクセ">{profile.snsHabit}</Section>
      </div>

      <section className="mt-5 rounded-[28px] border-4 border-neutral-900 bg-neutral-950 p-6 text-white shadow-soft">
        <p className="text-sm font-black text-white/60">刺さる一言</p>
        <p className="mt-2 text-2xl font-black leading-relaxed">{profile.quote}</p>
      </section>

      <section className="mt-5 rounded-[28px] border-4 border-neutral-900 bg-white p-6 shadow-soft">
        <h2 className="text-xl font-black">裏属性：{sub.name}</h2>
        <div className="mt-4 flex items-center gap-4">
          <img src={sub.image} alt={sub.name} className="h-24 w-24 object-contain" />
          <p className="leading-relaxed">
            人から見えやすいあなたは「{profile.name}」。仲良くなるほど見える内側には「{sub.name}」のクセもあります。<br />
            <span className="font-bold">{sub.catchphrase}</span>
          </p>
        </div>
      </section>

      <section className="mt-5 rounded-[28px] border-4 border-neutral-900 bg-white p-6 shadow-soft">
        <h2 className="text-xl font-black">相性</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <p className="font-black">相性が良いタイプ</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {profile.goodMatches.map((key) => <Link key={key} href={`/result?type=${key}`} className="rounded-full border-2 border-neutral-900 px-3 py-1 text-sm font-bold">{typeProfiles[key].name}</Link>)}
            </div>
          </div>
          <div>
            <p className="font-black">注意相性</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {profile.cautionMatches.map((key) => <Link key={key} href={`/result?type=${key}`} className="rounded-full border-2 border-neutral-900 px-3 py-1 text-sm font-bold">{typeProfiles[key].name}</Link>)}
            </div>
          </div>
        </div>
      </section>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link href="/diagnosis" className="rounded-full border-4 border-neutral-900 bg-white px-7 py-4 text-center font-black shadow-soft">もう一度診断する</Link>
        <a href={shareUrl} target="_blank" rel="noreferrer" className="rounded-full border-4 border-neutral-900 bg-neutral-950 px-7 py-4 text-center font-black text-white shadow-soft">Xでシェア</a>
      </div>
    </main>
  );
}
