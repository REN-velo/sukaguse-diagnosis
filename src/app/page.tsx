import Link from "next/link";
import { typeOrder, typeProfiles } from "@/data/types";
import { TypeCard } from "@/components/TypeCard";

export default function Home() {
  const featured = typeOrder.slice(0, 4).map((key) => typeProfiles[key]);
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:py-16">
      <section className="grid items-center gap-8 md:grid-cols-[1.05fr_.95fr]">
        <div>
          <p className="mb-3 inline-block rounded-full border-4 border-neutral-900 bg-white px-4 py-1 text-sm font-black shadow-soft">
            全20問・12タイプ
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
            好かれグセ<br />嫌われグセ診断
          </h1>
          <p className="mt-5 text-lg font-bold leading-relaxed md:text-xl">
            あなたが人に好かれる理由と、なぜか誤解されるクセがわかる。
          </p>
          <p className="mt-4 leading-relaxed text-neutral-700">
            メイン属性と裏属性から、仕事・学校・恋愛・人間関係のクセをかわいい動物キャラで診断します。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/diagnosis" className="rounded-full border-4 border-neutral-900 bg-neutral-950 px-7 py-4 text-center text-lg font-black text-white shadow-soft transition hover:-translate-y-1">
              診断をはじめる
            </Link>
            <Link href="/types" className="rounded-full border-4 border-neutral-900 bg-white px-7 py-4 text-center text-lg font-black shadow-soft transition hover:-translate-y-1">
              12タイプを見る
            </Link>
          </div>
        </div>
        <div className="rounded-[36px] border-4 border-neutral-900 bg-white p-5 shadow-soft">
          <div className="grid grid-cols-2 gap-3">
            {featured.map((profile) => (
              <div key={profile.key} className="rounded-[24px] p-3 text-center" style={{ background: profile.bg }}>
                <img src={profile.image} alt={profile.name} className="mx-auto h-28 w-28 object-contain" />
                <p className="mt-1 text-sm font-black">{profile.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-14 rounded-[36px] border-4 border-neutral-900 bg-white p-6 shadow-soft">
        <h2 className="text-2xl font-black">この診断でわかること</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {["好かれる理由", "誤解されやすいクセ", "相性と裏属性"].map((title) => (
            <div key={title} className="rounded-[24px] bg-[#fff8ea] p-5">
              <p className="text-lg font-black">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">結果ページで、仕事・学校・恋愛・SNSで出るクセまでまとめて見られます。</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
