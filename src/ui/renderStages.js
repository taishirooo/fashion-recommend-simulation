export function renderStages(stages, activeKey, container) {
  container.innerHTML = '';
  const activeIdx = activeKey !== null ? stages.findIndex((s) => s.key === activeKey) : -1;

  stages.forEach((stage, idx) => {
    const pill = document.createElement('div');
    let stateClass;
    if (activeKey === null) {
      stateClass = 'idle';
    } else if (idx < activeIdx) {
      stateClass = 'done';
    } else if (idx === activeIdx) {
      stateClass = 'active';
    } else {
      stateClass = 'idle';
    }
    pill.className = `stage-pill ${stateClass}`;
    pill.textContent = stage.label;
    container.appendChild(pill);
  });
}
