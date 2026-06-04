import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b-4 border-neutral-900 bg-[#fff8ea]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-black tracking-tight text-neutral-950">
          好かれグセ嫌われグセ診断
        </Link>
        <div className="flex gap-3 text-sm font-bold">
          <Link href="/diagnosis" className="hover:underline">診断</Link>
          <Link href="/types" className="hover:underline">一覧</Link>
          <Link href="/compatibility" className="hover:underline">相性</Link>
        </div>
      </nav>
    </header>
  );
}
