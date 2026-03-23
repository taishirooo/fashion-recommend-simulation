import { addLog } from '../ui/logger.js';

export async function runCandidate({ item, logEl }) {
  const candN = Math.floor(Math.random() * 51) + 20;
  await addLog('[Candidate gen]', 'log-cand', `FAISS近傍探索 開始 (ANN index, item=${item.id})`, 0, logEl);
  await addLog('[Candidate gen]', 'log-cand', `${candN}件の候補を取得`, 80, logEl);
  return { candN };
}
