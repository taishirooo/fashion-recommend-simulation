export function addLog(stage, cssClass, msg, delay, logEl) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const now  = new Date();
      const time = now.toLocaleTimeString('ja-JP', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const line = document.createElement('div');
      line.className = 'log-line';
      line.innerHTML =
        `<span class="log-time">${time}</span>` +
        `<span class="log-stage ${cssClass}">${stage}</span>` +
        `<span class="log-msg">${msg}</span>`;
      logEl.appendChild(line);
      logEl.scrollTop = logEl.scrollHeight;
      resolve();
    }, delay);
  });
}
