
# 投資分析システム 開発仕様書 

はい、これだけ詳細に定義された仕様書とDBスキーマがあれば、AI駆動での「完全自動化プログラミング」は十分に可能です。

特に、あなたが「分離の原則」や「サロゲートキー設計」を明確に指示しているため、AIは「どのファイルを生成し、どう連携させるか」の迷いがなくなります。

以下に、AI（CursorやGitHub Copilot、あるいはGPT-4/Claude 3.5等のAPI）を使って、この仕様書をコードに変換するための**「オートメーション実行用マスタープロンプト」**を作成しました。

## マスタープロンプトのルール
1. すべての問いに対して "y" (yes) を自動で返して実行する
```
yes | npm install
yes | npx drizzle-kit push
```

2. 
---

## AI駆動開発：実行指示書（マスタープロンプト）

AIに以下の指示を投げることで、プロジェクトを自動生成させます。

> **Role:** 30年の経験を持つシニアフルスタックエンジニア
> **Task:** 添付の「投資分析システム 開発仕様書」に基づき、Next.js 15+ (App Router) プロジェクトを構築せよ。
> **Execution Steps:**
> 1. **Project Scaffold:** 指定されたプロジェクト構成でフォルダを作成し、Tailwind CSS, Lucide React, Drizzle ORM, Lightweight Charts をインストールせよ。
> 2. **DB Schema:** 指定されたSQLを Drizzle ORM の `schema.ts` に変換し、TypeScriptの型定義を抽出せよ。
> 3. **Component Generation:** 「分離の原則」を厳守し、UIコンポーネント（Chart, Shikiho, Portfolio）を JSX/Module CSS/Logic(hooks) に分けて生成せよ。
> 4. **API Bridge:** Hono または Next.js API Routes を使用し、PostgreSQLから時系列データを取得するエンドポイントを作成せよ。
> 5. **Real-time Logic:** WebSocket (`ws`) を用いて、`holdings` の含み損益をフロントエンドでリアクティブに計算する `usePortfolio` フックを実装せよ。
> 
> 
> **Constraints:**
> * すべてのコンポーネントはダークモード (`#131722`) を前提とする。
> * ロジックを `page.tsx` に直接書かず、必ず `hooks/` または `lib/` に分離せよ。
> * 四季報の見出し（judgment_title）には、ポジティブ/ネガティブ判定に基づく動的スタイリングを適用せよ。
> 
> 

---

## AIが自動生成する際の「強み」と「注意点」

### AIが得意なこと（自動化しやすい）

* **DB ↔ ORM の変換:** SQLを Drizzle スキーマに書き換える作業は一瞬で終わります。
* **ボイラープレート作成:** サイドバー、ヘッダー、テーブル等のUI部品の量産。
* **型定義の同期:** DBの型をフロントエンドまで一気通貫で通すこと。

### 人間（あなた）が確認すべきこと

* **eスマート証券APIの認証:** APIキーや証明書の扱いはセキュリティに関わるため、環境変数の設定は手動で行うのが安全です。
* **WebSocketの疎通:** ローカル環境とサーバー環境でのWS接続パスの差異。
* **LLMのトークン管理:** Ollamaを叩く際のタイムアウト設定や、ニュースの長さに応じた要約精度の調整。

---

### ファイル構成構成（例）
ファイル分離を徹底し、スケーラビリティを確保します。
以下は一例で、作成しながらフォルダ構成を変更

```text
/invest-analysis-app
├── src
│   ├── app/                # Next.js App Router (Page structure)
│   ├── components/         # UI Components (TradingChart, Shikiho, Portfolio)
│   │   ├── Chart/          # Charting logic (Lightweight Charts)
│   │   ├── Shikiho/        # Fundamental data views
│   │   └── Portfolio/      # Asset management views
│   ├── lib/                # Shared logic (Drizzle/Prisma, API Client, WS)
│   ├── hooks/              # Custom hooks (useStockPrice, useHoldings)
│   └── styles/             # Global CSS / Theme (TradingView-like Dark Mode)
├── server/                 # Python/Node.js Backend (e-smart API Bridge)
├── scripts/                # Scrapers & DB Migrations
└── .env                    # Environment variables

```

---

## 2. 技術スタック詳細

| カテゴリ | 技術 | 備考 |
| --- | --- | --- |
| **Frontend** | **Next.js 15+** | App Router & Server Components |
| **Charting** | **Lightweight Charts** | **TradingView製**。高機能チャートのコア |
| **Database** | **TimescaleDB** | PostgreSQL拡張。株価の時系列処理に特化 |
| **ORM** | **Drizzle ORM** | 型安全かつ軽量。SQLに近い操作感 |
| **Realtime** | **WS / Socket.io** | 板情報・歩み値のストリーミング |
| **LLM Analysis** | **Ollama / vLLM** | ニュースの感情分析とポートフォリオ助言 |


###  Frontend
技術,用途,選定理由
Next.js 15+,フレームワーク,App Routerによる高速な描画とSSR/ISRの両立。
Tailwind CSS,スタイリング,ユーティリティファーストで、複雑なダークモードUIを迅速に構築。
Lightweight Charts,チャート描画,TradingView製。Canvasベースで数万件のデータも滑らかに描画。
Lucide React,アイコン,軽量で一貫性のあるUIアイコン。
Dnd Kit / Radix UI,インタラクション,ダッシュボードのレイアウトカスタマイズやアクセシビリティ対応。

###  Backend
技術,用途,選定理由
Node.js / Hono,APIサーバー,TypeScriptとの親和性が高く、軽量・高速なリクエスト処理。
WebSocket (ws),双方向通信,eスマート証券APIからのリアルタイムな板情報・歩み値の配信。
Drizzle ORM,データベース操作,型安全でSQLの知識を活かせる。Prismaより軽量。
Python (FastAPI),サブサーバー,LLM（Ollama等）の実行や、ニュースサイトのスクレイピング用。


### Database
技術,用途,選定理由
PostgreSQL,メインDB,ユーザー、ポートフォリオ、四季報データの堅牢な管理。
TimescaleDB,時系列データ拡張,PostgreSQL上で動作。株価ヒストリカルデータの圧縮と高速検索。
Redis,キャッシュ,最新の板情報やセッション情報の低遅延アクセス。

### AI & Data Analyze
技術,用途,選定理由
Ollama / vLLM,ローカルLLM,プライバシーを保ちつつ、ニュースの感情分析や要約を高速実行。
ChromaDB,ベクトルDB,時事通信や四季報コメントをベクトル化し、関連ニュースをRAGで検索。
Cheerio / Playwright,ニュース取得,Web上の最新ニュースを自動でクローリング。

## 開発のこだわり
分離の原則: Logic（データ処理）、View（JSX）、Style（Tailwind/CSS）, Component（UIコンポーネント）を明確に分け、メンテナンス性の高いコードベースを目指します。

高密度UI: プロ仕様のツールとして、余白を詰めつつ視認性を確保したデザイン。

拡張性: 日本株だけでなく米国株、あるいは仮想通貨などのデータソース追加も容易なサロゲートキー設計。
---

## 3. データベース・スキーマ (Updated)

ユーザーの資産管理と、四季報レベルの深い分析を可能にする設計です。

```sql
-- [1] 銘柄・企業マスター
CREATE TABLE companies (
    id SERIAL PRIMARY KEY,
    symbol VARCHAR(20) NOT NULL,
    exchange_code VARCHAR(10) NOT NULL,
    company_name TEXT NOT NULL,
    industry_code VARCHAR(10),
    is_active BOOLEAN DEFAULT TRUE,
    UNIQUE(symbol, exchange_code)
);

-- [2] 四季報・ファンダメンタルズ
CREATE TABLE company_analysis (
    id SERIAL PRIMARY KEY,
    company_id INTEGER REFERENCES companies(id) ON DELETE CASCADE,
    target_year INTEGER NOT NULL,
    target_quarter INTEGER NOT NULL,
    business_description TEXT,
    characteristic TEXT,
    judgment_title TEXT,        -- 【絶好調】等の見出し
    commentary TEXT,            -- 記者の分析記事
    material_topic TEXT,        -- 【トピックス】
    capital_ratio NUMERIC,      -- 自己資本比率
    roe NUMERIC, roa NUMERIC,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- [3] 業績推移
CREATE TABLE financial_results (
    id SERIAL PRIMARY KEY,
    company_id INTEGER REFERENCES companies(id) ON DELETE CASCADE,
    fiscal_period DATE NOT NULL,
    revenue BIGINT,
    operating_profit BIGINT,
    ordinary_profit BIGINT,     -- 経常利益
    net_profit BIGINT,
    eps NUMERIC, dividend NUMERIC,
    status_label VARCHAR(10),   -- 「連」「予」等
    is_forecast BOOLEAN DEFAULT FALSE
);

-- [4] 株価 (TimescaleDB)
CREATE TABLE stock_prices (
    time TIMESTAMPTZ NOT NULL,
    company_id INTEGER REFERENCES companies(id),
    symbol VARCHAR(20) NOT NULL,
    open NUMERIC, high NUMERIC, low NUMERIC, close NUMERIC,
    volume BIGINT,
    adjustment_factor NUMERIC DEFAULT 1.0
);
SELECT create_hypertable('stock_prices', 'time');

-- [5] ユーザー & ポートフォリオ
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE portfolios (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

CREATE TABLE holdings (
    id SERIAL PRIMARY KEY,
    portfolio_id INTEGER REFERENCES portfolios(id) ON DELETE CASCADE,
    company_id INTEGER REFERENCES companies(id),
    quantity NUMERIC NOT NULL,
    average_price NUMERIC NOT NULL,
    last_updated TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(portfolio_id, company_id)
);

```

---

## 4. UI/UX 仕様：TradingView ライクな設計

Investing.com や TradingView の操作感を実現するためのポイントです。

### ① ダークモード & マルチペイン・レイアウト

* **Theme:** 背景 `#131722`（TradingView標準色）を基調としたダークテーマ。
* **Sidebar:** 左側に銘柄ウォッチリスト、右側に四季報詳細とLLM分析を表示。
* **Main Pane:** `Lightweight Charts` を全画面表示し、下部に出来高やMACD等のインジケーターを配置。

### ② インタラクティブなチャート

* **オーバーレイ:** チャート上に、`news_sentiment` から抽出したニュースイベントをアイコンで表示。
* **保有線:** `holdings` の平均取得単価をチャート上に水平線として描画。

---

## 5. 自動化プロンプト・ガイドライン

> **生成ルール:**
> 1. **コンポーネント分離:** `ChartContainer.tsx` (Logic), `ChartView.tsx` (Structure), `Chart.module.css` (Style) に分けること。
> 2. **リアルタイム更新:** WebSocket経由で届く価格データを、チャートの最新足に `update()` メソッドで反映させる処理を含めること。
> 3. **ファンダメンタルズ表示:** 四季報の「見出し（judgment_title）」はポジティブ/ネガティブに応じて色分け（赤/青）すること。
> 
> 

---

https://www.google.com/search?q=TradingView%E3%82%84Investing.comの洗練されたUIを意識しつつ、ポートフォリオ管理と銘柄分析がシームレスに繋がる画面設計を仕様書に追加します。

---

## 6. 画面設計（UI/UX Design）

全体的に**ダークモード**を基調とし、情報を高密度に、かつ整然と表示するレイアウトを採用します。

### 6.1. 認証系 (Login / Register)

* **SNSログイン優先:** Google/GitHub等のアイコンを中央に配置。
* **デザイン:** ガラスモーフィズム（背景ぼかし）を取り入れたシンプルなカードデザイン。

### 6.2. トップ画面 (Dashboard)

ユーザーがログインして最初に目にする、資産全体の俯瞰画面です。

* **資産サマリー:** 総資産、前日比(%)、評価損益を巨大な数値で表示。
* **簡易ポートフォリオ:** 保有比率をドーナツチャートで表示。
* **マーケット概況:** 日経平均、S&P500、為替（ドル円）のミニチャートをヘッダー直下に配置。

### 6.3. ポートフォリオ・保有銘柄管理画面

Investing.comのポートフォリオ機能を踏襲した、高機能な一覧画面です。

* **銘柄テーブル:** * 銘柄コード/社名、現在値（リアルタイム更新）、取得単価、保有数、時価評価額、損益（額・率）。
* **ヒートマップ:** 損益状況を色の濃淡で直感的に表示（プラスは緑/赤、マイナスは赤/青など設定可能）。


* **アクション:** 各行に「売買入力」「詳細チャートへ」「LLM分析」ボタンを配置。

### 6.4. 銘柄検索 & 銘柄詳細画面

TradingViewライクな、分析に特化した画面です。

* **検索バー:** ヘッダーに常駐。シンボルだけでなく、業種や四季報のキーワードでも検索可能。
* **詳細レイアウト（マルチペイン）:**
* **左メイン:** `Lightweight Charts` によるメインチャート。
* **右サイド:** * 上段：リアルタイム板情報。
* 下段：**四季報サマリー**（見出し、記者コメント、財務インジケーター）。


* **下段:** 関連ニュースとLLMによる感情分析スコア。



### 6.5. 銘柄保有管理（入力モーダル）

* **トランザクション入力:** 買付日（カレンダー選択）、数量、株価、手数料、メモ（LLM分析用）をシンプルに入力。

---

## 7. コンポーネント構成案 (Next.js)

画面設計に基づき、各パーツを再利用可能なコンポーネントとして分離します。

| コンポーネント名 | 役割 | ファイル分離方針 |
| --- | --- | --- |
| `RealtimeTicker` | ヘッダーの指数・為替ストリーミング | `Ticker.tsx`, `Ticker.module.css` |
| `TradingChart` | Lightweight Charts本体と描画ロジック | `Chart.tsx`, `useChartLogic.ts` |
| `ShikihoCard` | 四季報データと財務数値の表示 | `Shikiho.tsx`, `FinancialTable.tsx` |
| `SentimentPanel` | LLMによるニュース分析と感情スコア表示 | `Sentiment.tsx`, `NewsList.tsx` |
| `PortfolioTable` | 保有銘柄の損益一覧 | `Table.tsx`, `RowItem.tsx` |

---

## 8. 自動化プロンプトへの追加指示

> **UIの実装ルール:**
> 1. **ダッシュボード:** サイドバーは折りたたみ可能にし、チャートの表示領域を最大化できるようにすること。
> 2. **リアルタイム性:** ポートフォリオの「評価損益」は、WebSocketから届く最新株価と `holdings` テーブルの `average_price` を用いて、フロントエンド側でリアルタイムに再計算すること。
> 3. **検索UX:** 検索窓は `Cmd+K` でフォーカスできるショートカットを実装し、インクリメンタルサーチ（入力中検索）に対応させること。
> 
> 

---