# DOPA! — TOEIC ENGLISH ARCADE

1画面1問のTOEIC学習クイズ。正解で効果音とコンボ、不正解で爆発。自分のペースでスワイプして次へ進めます。

- 単語12問・短文穴埋め12問の自主制作4択クイズ
- 5連続正解で確変、獲得ポイント2倍
- スマホの上スワイプ、PCのホイール、次問ボタンに対応
- キーボードは1〜4で回答、上・右キーで次問
- 効果音のオン・オフに対応。成績はプレイ中のみ保持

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

## 確認・本番起動

```sh
npm run lint
npm test
npm run build
npm start
```
