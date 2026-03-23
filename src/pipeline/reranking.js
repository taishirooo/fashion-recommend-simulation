import { addLog } from '../ui/logger.js';

export async function runReranking({ logEl }) {
  await addLog('[Re-ranking]', 'log-rerank', `ビジネスルール適用: カテゴリ上限チェック`, 0, logEl);
  await addLog('[Re-ranking]', 'log-rerank', `多様性制約: 同ブランド連続を回避`, 70, logEl);
  await addLog('[Re-ranking]', 'log-rerank', `在庫切れフィルタ: 0件除外`, 80, logEl);
  await addLog('[Re-ranking]', 'log-rerank', `セール品ブースト: 対象アイテムをスコアアップ`, 80, logEl);
}
