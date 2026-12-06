# 無双英語 — DOPA! TOEIC ENGLISH ARCADE

1画面1問のTOEIC学習クイズ。正解で効果音とコンボ、不正解で爆発。自分のペースでスワイプして次へ進めます。

公開アプリ：**https://yuri29peko.github.io/a/**

- 単語16問・短文穴埋め12問の自主制作4択クイズ
- 難易度別の基本点：初級1,000 / 中級3,000 / 上級6,000。連撃で最大2.8倍、5連続正解で確変・さらに2倍
- 正解すると液晶いっぱいの赤金演出に切り替わり、立体ゴールドの数字が下からひょっこり弾んで登場。累計点は液晶上の装飾部分に常時表示
- スマホの上スワイプ、PCのホイール、次問ボタンに対応
- キーボードは1〜4で回答、上・右キーで次問
- 効果音のオン・オフに対応。成績はプレイ中のみ保持
- 実機写真を参考にした台と、下部操作盤の4択。上部は「暴凶星」を参考にした赤縁ゴールドの「無双英語」
- 正解時は実機の告知音を意識した、鋭い立ち上がりと厚い「キュイン」の響き。試聴は `/audio/dochuun-preview.wav`

企画・仕様は [企画書](docs/企画書.md) と [設計書](docs/設計書.md) を参照してください。

## 開発環境

- Node.js 26.14.0 LTS（npm同梱）
- Next.js 16.5.0 / React 19
- App Router / ESLint

## 起動

```sh
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開きます。トップページは `src/app/page.js` です。

スマホで遊ぶ場合は`npm run dev -- --hostname 0.0.0.0`で起動し、同じWi-Fiのスマホから`http://MacのLANアドレス:3000`へ接続します。

## 確認・本番起動

```sh
npm run lint
npm test
npm run build
npm start
```

## GitHub Pagesへの公開

`main`へのpushでGitHub Actionsがテスト・画像軽量化・静的書き出し・Pagesへのデプロイを行います。

```sh
npm run build:pages
```

静的ファイルは`out/`に出力されます。GitHub Pagesでは`/a/`配下のURLで画像・フォント・JavaScriptを読み込み、正解音はブラウザ内で合成します。
