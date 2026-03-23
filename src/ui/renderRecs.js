export function renderRecs(recs, container) {
  container.innerHTML = '';
  if (!recs || recs.length === 0) {
    container.innerHTML = '<div class="empty-state">まだ推薦がありません</div>';
    return;
  }
  recs.forEach((rec, idx) => {
    const el = document.createElement('div');
    el.className = 'rec-item';
    const colorBorder = rec.item.border ? 'border:0.5px solid #ccc;' : '';
    el.innerHTML =
      `<div class="rec-rank">#${idx + 1}</div>` +
      `<div class="rec-dot" style="background:${rec.item.col};${colorBorder}"></div>` +
      `<div class="rec-info">` +
        `<div class="rec-name">${rec.item.name}</div>` +
        `<div class="rec-reason">${rec.reason}</div>` +
      `</div>` +
      `<div class="rec-score">${rec.score.toFixed(2)}</div>`;
    container.appendChild(el);
  });
}
