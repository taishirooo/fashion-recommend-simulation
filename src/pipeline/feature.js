import { addLog } from '../ui/logger.js';

export async function runFeature({ user, item, viewHistory, logEl }) {
  await addLog('[Feature]', 'log-feature', `user embedding を Feature Store から取得`, 40, logEl);
  await addLog('[Feature]', 'log-feature', `prefs: ${user.prefs.join(', ')} / brands: ${user.brands.join(', ')}`, 80, logEl);
  await addLog('[Feature]', 'log-feature', `session context: ${viewHistory.length} views, last=${item.cat}`, 80, logEl);
}
