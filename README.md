# Fashion EC 推薦システム シミュレーター

ファッションECの推薦バックエンドパイプライン（Ingestion → Feature → Candidate Generation → L1/L2 Ranking → Re-ranking → Serve）をブラウザ上でステップ実行できる学習用シミュレーターです。

## 起動方法

```bash
cd fashion-rec-sim
python -m http.server 8080
```

ブラウザで `http://localhost:8080` を開く。

## 使い方

1. 左カラムの商品カードをクリックすると「閲覧」イベントが発火し、バックエンドパイプラインが順次実行される
2. 右カラムのログにステージごとの処理内容がリアルタイムで表示される
3. 同じユーザーで2回目以降のクリックはキャッシュHITとなり、短縮フローで返却される
4. 「ユーザー切替」で3人のユーザーを順番に切り替えられる
5. 「リセット」でキャッシュ・履歴・UIをすべて初期化する

## フォルダ構成

```
fashion-rec-sim/
├── index.html                  # エントリーHTML（骨格のみ）
├── README.md                   # このファイル
└── src/
    ├── app.js                  # エントリーポイント・パイプライン制御
    ├── styles.css              # 全スタイル定義
    ├── data/
    │   ├── items.js            # 商品マスタ（5件）
    │   ├── users.js            # ユーザーマスタ（3件）
    │   └── stages.js           # パイプラインステージ定義（7段階）
    ├── state/
    │   └── store.js            # グローバル状態管理（getter/setter）
    ├── recommender/
    │   ├── cache.js            # インメモリキャッシュ（TTL付きMap）
    │   └── scorer.js           # アイテムスコアリング・推薦理由生成
    ├── pipeline/
    │   ├── ingestion.js        # ステージ1: イベント受信・Kafkaエンキュー
    │   ├── feature.js          # ステージ2: Feature Store参照・埋め込み取得
    │   ├── candidate.js        # ステージ3: FAISS近傍探索・候補生成
    │   ├── ranking.js          # ステージ4-5: GBDT(L1)・DNN(L2)スコアリング
    │   ├── reranking.js        # ステージ6: ビジネスルール・多様性制約適用
    │   └── serve.js            # ステージ7: Top-5返却・Redisキャッシュ書き込み
    └── ui/
        ├── logger.js           # ログ追記ユーティリティ（Promise+setTimeout）
        ├── renderItems.js      # 商品グリッド描画
        ├── renderStages.js     # ステージインジケータ描画
        └── renderRecs.js       # 推薦結果描画
```

## 本番スタックとの対応表

| シミュレーター                        | 本番スタック（例）                            |
|--------------------------------------|---------------------------------------------|
| 商品クリック → Ingestion              | クライアントSDK → Kafka / Kinesis            |
| Feature Store参照                    | Redis / Feast / Tecton                      |
| FAISS近傍探索（Candidate gen）        | FAISS / ScaNN / Pinecone（ANN検索）          |
| GBDTスコアリング（L1 Ranking）        | LightGBM / XGBoost（軽量・高速フィルタ）     |
| DNNスコアリング（L2 Ranking）         | TensorFlow Serving / TorchServe（精度重視）  |
| ビジネスルール（Re-ranking）          | ルールエンジン / A/Bテストフラグ             |
| インメモリキャッシュ（cache.js）      | Redis / Memcached（推薦結果キャッシュ）       |
| Top-5返却（Serve）                    | REST API / gRPC エンドポイント               |
| ステージインジケータ                  | Datadog / Grafana パイプライン監視ダッシュボード |
