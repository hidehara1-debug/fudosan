# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Supabase認証機能付きの不動産管理Webアプリ(React + Vite)。メールアドレス/パスワードでの会員登録・ログインを行い、ログイン後に物件一覧(ダミーデータ)を表示する。

## Commands

- `npm run dev` — 開発サーバーを起動(デフォルト http://localhost:5173、使用中の場合は自動で別ポート)
- `npm run build` — 本番ビルド(`dist/`に出力)
- `npm run preview` — ビルド済み成果物をローカルでプレビュー
- `npm run lint` — oxlintによるlint実行

このプロジェクトに自動テストは設定されていない。

## Environment variables

SupabaseのProject URLとPublishable keyは`.env`で管理する(`.gitignore`済み、コミットしない)。

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

キーの一覧は`.env.example`を参照。Viteの仕様上、クライアントに公開する環境変数には`VITE_`プレフィックスが必須。

## Architecture

- `src/lib/supabaseClient.js` — Supabaseクライアントのシングルトンインスタンス。`.env`の値から生成。
- `src/contexts/AuthContext.jsx` — `AuthProvider`と`useAuth`フック。Supabaseのセッション状態(`onAuthStateChange`)をアプリ全体に配信し、`signUp`/`signIn`/`signOut`を提供する。認証まわりのロジックはここに集約する。
- `src/components/ProtectedRoute.jsx` — 未ログイン時に`/login`へリダイレクトするラッパーコンポーネント。認証が必要なルートはこれで包む。
- `src/App.jsx` — `react-router-dom`によるルーティング定義(`/login`, `/signup`, `/properties`)。`main.jsx`で`BrowserRouter`が最上位に配置されている。
- `src/pages/` — 画面コンポーネント(`Login`, `SignUp`, `Properties`)。
- `src/data/dummyProperties.js` — 物件一覧画面で使うダミーデータ。実データ連携時はここをSupabaseからのfetchに置き換える想定。

## Git workflow

- このリポジトリは`origin`が`https://github.com/hidehara1-debug/fudosan.git`の`master`ブランチに紐づいている。
- **コードを変更するたびに、コミットしてGitHubにプッシュすること。** 動作する単位の変更が完了したら都度`git add`・`git commit`(意味のあるメッセージ)・`git push origin master`を行い、作業をコミット/プッシュしないまま放置しない。
- `master`へのforce pushは行わない。
