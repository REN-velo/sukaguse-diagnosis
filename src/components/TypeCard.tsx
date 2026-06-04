import Link from "next/link";
import type { TypeProfile } from "@/data/types";

export function TypeCard({ profile }: { profile: TypeProfile }) {
  return (
    <Link
      href={`/result?type=${profile.key}`}
      className="block rounded-[28px] border-4 border-neutral-900 bg-white p-4 shadow-soft transition hover:-translate-y-1"
      style={{ background: profile.bg }}
    >
      <img src={profile.image} alt={`${profile.name} ${profile.characterName}`} className="mx-auto h-40 w-40 object-contain" />
      <div className="mt-3 text-center">
        <p className="text-xl font-black">{profile.name}</p>
        <p className="text-sm font-bold text-neutral-700">{profile.characterName}</p>
        <p className="mt-2 text-sm leading-relaxed">{profile.catchphrase}</p>
      </div>
    </Link>
  );
}
