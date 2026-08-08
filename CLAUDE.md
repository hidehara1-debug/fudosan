# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Supabase認証機能付きの不動産管理Webアプリ(React + Vite)。メールアドレス/パスワードでの会員登録・ログインを行い、ログイン後に自分が登録した物件の一覧・登録・編集・削除(CRUD)を行う。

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
- `src/lib/propertiesApi.js` — `properties`テーブルに対するCRUD関数(`fetchProperties`/`createProperty`/`updateProperty`/`deleteProperty`)。DBアクセスはここに集約する。
- `src/components/PropertyForm.jsx` — 物件の新規登録・編集を兼用するフォーム(`initialProperty`の有無でモード切替)。
- `src/components/PropertyCard.jsx` — 物件名・家賃・エリア・間取りの表示と、編集・削除ボタン。
- `supabase/sql/` — Supabaseに適用するSQL(テーブル定義・RLSポリシー)。Supabase CLIのマイグレーション連携はしていないため、Supabaseダッシュボードの SQL Editor で手動実行する運用。スキーマを変更したら連番のファイルを追加すること。

### properties テーブルとRLS

`supabase/sql/001_create_properties_table.sql`で作成。列: `id`, `name`(物件名), `rent`(家賃・円), `area`(エリア名), `layout`(間取り), `user_id`(登録者、`auth.users`参照), `created_at`。RLSを有効化し、select/insert/update/deleteのすべてで`auth.uid() = user_id`を要求するポリシーを設定しているため、ユーザーは自分が登録した物件のみ操作できる。

## Git workflow

- このリポジトリは`origin`が`https://github.com/hidehara1-debug/fudosan.git`の`master`ブランチに紐づいている。
- **コードを変更するたびに、コミットしてGitHubにプッシュすること。** 動作する単位の変更が完了したら都度`git add`・`git commit`(意味のあるメッセージ)・`git push origin master`を行い、作業をコミット/プッシュしないまま放置しない。
- `master`へのforce pushは行わない。
