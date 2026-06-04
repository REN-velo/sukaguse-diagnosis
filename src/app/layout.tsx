import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "好かれグセ嫌われグセ診断",
  description: "あなたが人に好かれる理由と、なぜか誤解されるクセがわかる20問診断。",
  openGraph: {
    title: "好かれグセ嫌われグセ診断",
    description: "あなたが人に好かれる理由と、なぜか誤解されるクセがわかる20問診断。",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
