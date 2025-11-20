# 東京高専 Dormsystem フロントエンド

寮生向けポータル・管理システムのフロントエンド実装。

## 技術スタック

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite (SWC)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Routing**: React Router v7
- **Icons**: lucide-react

## 主要機能（実装済み）

### ✅ 完全実装済み
- **ダッシュボード**: リアルタイム時計、次の点呼表示、ポイント閾値ビジュアル、今日の予定、お知らせ簡易表示、天気情報（OpenWeatherMap統合）
- **申請管理**: 欠食届・外泊届フォーム（日付選択、期限バリデーション、確認画面）、申請履歴一覧、詳細表示
- **ポイント履歴**: 検索・ソート・ページネーション対応履歴テーブル、有効/消滅ステータス表示
- **掲示板**: スレッド一覧選択、返信表示、添付ファイルプレビュー、リアルタイム入力
- **カレンダー・お知らせ**: 横並びレイアウト、未読バッジ、モーダル詳細表示
- **Webプリント**: D&Dアップロード、印刷設定（部数・カラー・向き）、印刷履歴
- **図書管理**: 貸借履歴テーブル、返却期限表示、延滞検知、検索機能
- **アカウント設定**: プロフィール表示、パスワード変更モーダル、テーマ切替（light/dark/system）

### 🔄 今後実装予定
- バックエンドAPI統合（認証、データ取得）
- バーコードスキャン機能
- 多段階承認ワークフロー
- 通知システム（プッシュ通知）
- Mimamail連携
- 管理者用ダッシュボード

## セットアップ

### 前提条件
- Node.js 20以上
- npm または pnpm

### インストール

```bash
npm install
```

### 環境変数設定

`.env.example` をコピーして `.env` を作成:

```bash
cp .env.example .env
```

OpenWeatherMap APIキーを取得して設定:
```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

### 開発サーバー起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開く。

### ビルド

```bash
npm run build
```

### プレビュー

```bash
npm run preview
```

## プロジェクト構造

```
src/
├── components/        # 再利用可能コンポーネント
│   ├── ui/           # shadcn/ui コンポーネント
│   ├── app-sidebar.tsx
│   ├── bottom-tab.tsx
│   └── request-form-dialog.tsx
├── pages/            # ページコンポーネント
│   ├── Dashboard.tsx
│   ├── Requests.tsx
│   ├── PointLog.tsx
│   ├── Board.tsx
│   ├── Calendar.tsx
│   ├── Print.tsx
│   ├── Library.tsx
│   ├── Settings.tsx
│   └── Account.tsx
├── lib/              # ユーティリティ
│   ├── utils.ts
│   └── weather.ts    # 天気API統合
├── hooks/            # カスタムフック
├── types/            # 型定義
└── App.tsx           # ルーティング設定
```

## 仕様書

詳細な仕様は `仕様書&設計書/` 以下を参照:
- `要件定義書.md`: 機能要件・非機能要件
- `DB設計.md`: データモデル・ER図
- `バックエンド動作仕様書.md`: API仕様・認証
- `フロントエンド動作仕様書.md`: 画面一覧・状態管理
- `UIフロー.md`: 画面遷移図

## ライセンス

MIT
