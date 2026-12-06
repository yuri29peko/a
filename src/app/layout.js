import "./globals.css";

export const metadata = {
  title: "DOPA! — 正解を、ブチ上げろ。",
  description: "単語も文法も、1問ずつテンポよく。コンボと音で盛り上がるTOEIC学習アーケード。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
