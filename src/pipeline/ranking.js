import { addLog } from '../ui/logger.js';

export async function runRanking({ candN, logEl, onL2 }) {
  const r1n = Math.max(2, Math.floor(candN * 0.2));
  const r2n = Math.max(1, Math.floor(r1n * 0.25));

  await addLog('[L1 Ranking]', 'log-rank1', `GBDTスコアリング開始 (${candN}件)`, 0, logEl);
  await addLog('[L1 Ranking]', 'log-rank1', `${candN}件 → ${r1n}件`, 90, logEl);

  if (onL2) onL2();

  await addLog('[L2 Ranking]', 'log-rank2', `DNNスコアリング開始 (${r1n}件)`, 80, logEl);
  await addLog('[L2 Ranking]', 'log-rank2', `${r1n}件 → ${r2n}件`, 90, logEl);

  return { r1n, r2n };
}
