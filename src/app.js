import { ITEMS }  from './data/items.js';
import { USERS }  from './data/users.js';
import { STAGES } from './data/stages.js';
import { getState, setState, pushHistory, resetState } from './state/store.js';
import { cacheGet, cacheSet, cacheClear }              from './recommender/cache.js';
import { scoreItem, getReason }                         from './recommender/scorer.js';
import { runIngestion } from './pipeline/ingestion.js';
import { runFeature }   from './pipeline/feature.js';
import { runCandidate } from './pipeline/candidate.js';
import { runRanking }   from './pipeline/ranking.js';
import { runReranking } from './pipeline/reranking.js';
import { runServe }     from './pipeline/serve.js';
import { addLog }       from './ui/logger.js';
import { renderItems }  from './ui/renderItems.js';
import { renderStages } from './ui/renderStages.js';
import { renderRecs }   from './ui/renderRecs.js';

// --- DOM references ---
const itemGridEl  = document.getElementById('item-grid');
const stageBarEl  = document.getElementById('stage-bar');
const logAreaEl   = document.getElementById('log-area');
const recListEl   = document.getElementById('rec-list');
const userBadgeEl = document.getElementById('user-badge');
const mLatEl      = document.getElementById('m-lat');
const mCacheEl    = document.getElementById('m-cache');
const mHistEl     = document.getElementById('m-hist');

// --- Helpers ---
function resetUI() {
  logAreaEl.innerHTML = '';
  recListEl.innerHTML = '<div class="empty-state">パイプライン実行中...</div>';
  renderStages(STAGES, null, stageBarEl);
  mLatEl.textContent   = '—';
  mCacheEl.textContent = '—';
}

function updateHistMetric() {
  const { viewHistory } = getState();
  mHistEl.textContent = viewHistory.length;
}

// --- Pipeline ---
async function onItemClick(itemId) {
  const { running, currentUser, viewHistory } = getState();
  if (running) return;

  setState({ running: true, activeItem: itemId });
  pushHistory(itemId);
  updateHistMetric();

  const item      = ITEMS.find((x) => x.id === itemId);
  const user      = USERS[currentUser];
  const cacheKey  = `rec:${user.id}:similar_items`;
  const cached    = cacheGet(cacheKey);

  resetUI();
  renderItems(ITEMS, itemId, itemGridEl, onItemClick);

  const t0 = performance.now();

  if (cached) {
    // ---- Cache HIT path ----
    renderStages(STAGES, 'ingest', stageBarEl);
    await runIngestion({ user, item, logEl: logAreaEl });

    renderStages(STAGES, 'feature', stageBarEl);
    await runFeature({ user, item, viewHistory: getState().viewHistory, logEl: logAreaEl });

    renderStages(STAGES, 'serve', stageBarEl);
    await addLog('[Cache]', 'log-cache', `Redis HIT — user=${user.id} surface=similar_items`, 350, logAreaEl);
    await runServe({ user, logEl: logAreaEl, fromCache: true });

    mCacheEl.textContent = 'HIT';
    renderRecs(cached, recListEl);
  } else {
    // ---- Full pipeline ----
    renderStages(STAGES, 'ingest', stageBarEl);
    await runIngestion({ user, item, logEl: logAreaEl });

    renderStages(STAGES, 'feature', stageBarEl);
    await runFeature({ user, item, viewHistory: getState().viewHistory, logEl: logAreaEl });

    renderStages(STAGES, 'cand', stageBarEl);
    const { candN } = await runCandidate({ item, logEl: logAreaEl });

    renderStages(STAGES, 'rank1', stageBarEl);
    const { r1n, r2n } = await runRanking({
      candN,
      logEl: logAreaEl,
      onL2: () => renderStages(STAGES, 'rank2', stageBarEl),
    });

    renderStages(STAGES, 'rerank', stageBarEl);
    await runReranking({ logEl: logAreaEl });

    // Score & cache results
    const recs = ITEMS
      .filter((x) => x.id !== item.id)
      .map((x) => ({ item: x, score: scoreItem(x, user, item), reason: getReason(x.cat) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    cacheSet(cacheKey, recs);

    renderStages(STAGES, 'serve', stageBarEl);
    await runServe({ user, logEl: logAreaEl, fromCache: false });

    mCacheEl.textContent = 'MISS';
    renderRecs(recs, recListEl);
  }

  // Mark all stages done after pipeline finishes
  renderStages(STAGES, null, stageBarEl);
  // Show all done by setting to a key past the last
  const allDoneIdx = STAGES.length;
  const container = stageBarEl;
  container.querySelectorAll('.stage-pill').forEach((pill) => {
    pill.classList.remove('active', 'idle');
    pill.classList.add('done');
  });

  const elapsed = Math.round(performance.now() - t0);
  mLatEl.textContent = `${elapsed} ms`;

  setState({ running: false });
}

// --- User change ---
function changeUser() {
  const { currentUser } = getState();
  const next = (currentUser + 1) % USERS.length;
  setState({ currentUser: next });
  userBadgeEl.textContent = `ユーザー: ${USERS[next].label}`;
}

// --- Reset ---
function resetAll() {
  resetState();
  cacheClear();
  renderItems(ITEMS, null, itemGridEl, onItemClick);
  renderStages(STAGES, null, stageBarEl);
  logAreaEl.innerHTML  = '<div class="empty-state">商品をクリックするとパイプラインが動きます</div>';
  recListEl.innerHTML  = '<div class="empty-state">まだ推薦がありません</div>';
  mLatEl.textContent   = '—';
  mCacheEl.textContent = '—';
  mHistEl.textContent  = '0';
}

// --- Event listeners ---
document.getElementById('btn-change-user').addEventListener('click', changeUser);
document.getElementById('btn-reset').addEventListener('click', resetAll);

// --- Initial render ---
renderItems(ITEMS, null, itemGridEl, onItemClick);
renderStages(STAGES, null, stageBarEl);
mHistEl.textContent = '0';
