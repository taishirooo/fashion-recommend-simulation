import { addLog } from '../ui/logger.js';

export async function runIngestion({ user, item, logEl }) {
  await addLog('[Ingestion]', 'log-ingest', `event: user=${user.id} item=${item.id} action=view`, 0, logEl);
  await addLog('[Ingestion]', 'log-ingest', `→ Kafkaトピック "interactions" にエンキュー`, 80, logEl);
}
