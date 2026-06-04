import { TypeCard } from "@/components/TypeCard";
import { typeOrder, typeProfiles } from "@/data/types";

export default function TypesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <div className="text-center">
        <h1 className="text-4xl font-black md:text-5xl">12タイプ一覧</h1>
        <p className="mt-3 font-bold text-neutral-700">あなたはどの動物キャラ？それぞれの好かれグセ・誤解されグセをチェック。</p>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {typeOrder.map((key) => <TypeCard key={key} profile={typeProfiles[key]} />)}
      </div>
    </main>
  );
}
