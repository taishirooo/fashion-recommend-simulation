import { addLog } from '../ui/logger.js';

export async function runServe({ user, logEl, fromCache }) {
  if (fromCache) {
    await addLog('[Serve]', 'log-serve', `キャッシュから推薦を返却`, 0, logEl);
  } else {
    await addLog('[Serve]', 'log-serve', `Top-5 返却 + Redis キャッシュ (TTL=60s, user=${user.id})`, 80, logEl);
  }
}
