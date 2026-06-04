# 好かれグセ嫌われグセ診断

20問に答えると、12タイプの中から「メインタイプ」と「裏属性」が出る診断サイトです。

## 使っている技術

- Next.js App Router
- TypeScript
- Tailwind CSS
- 画像は `public/characters/` 配下に配置

## ローカルで起動する方法

```bash
npm install
npm run dev
```

ブラウザで以下を開きます。

```txt
http://localhost:3000
```

## 主要ページ

- `/` トップページ
- `/diagnosis` 診断ページ
- `/result?type=fire&sub=water` 結果ページ
- `/types` 12タイプ一覧
- `/compatibility` 相性診断

## 画像ファイル

画像は以下のパスで参照しています。

```txt
public/characters/fire.png
public/characters/water.png
public/characters/wind.png
public/characters/earth.png
public/characters/thunder.png
public/characters/grass.png
public/characters/ice.png
public/characters/light.png
public/characters/shadow.png
public/characters/star.png
public/characters/mist.png
public/characters/iron.png
```

## 診断ロジック

各回答に紐づいた `type` に1点を加算します。
点数が最も高いタイプがメインタイプ、2番目に高いタイプが裏属性です。
同点の場合は、後半の質問で最後に選ばれたタイプを優先します。

## デプロイ

VercelにGitHubリポジトリを接続してデプロイするのがおすすめです。
