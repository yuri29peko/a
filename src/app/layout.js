import "./globals.css";
import localFont from "next/font/local";

const pachinkoFont = localFont({
  src: "./fonts/NotoSerifJP-Black.ttf",
  variable: "--font-pachinko",
  display: "swap",
  weight: "900",
});

export const metadata = {
  title: "無双英語 | DOPA! TOEICアーケード",
  description: "単語も文法も、1問ずつテンポよく。コンボと音で盛り上がるTOEIC学習アーケード。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body className={pachinkoFont.variable}>{children}</body>
    </html>
  );
}
