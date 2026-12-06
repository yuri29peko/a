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
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/manifest.webmanifest`,
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "無双英語" },
  icons: { apple: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/apple-touch-icon.png` },
  description: "100秒のTOEICシューティング。4択を撃ち抜き、5段階の確変と最大40倍のスコアを狙え。",
};

export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#10070d", colorScheme: "dark" };

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body className={pachinkoFont.variable}>{children}</body>
    </html>
  );
}
