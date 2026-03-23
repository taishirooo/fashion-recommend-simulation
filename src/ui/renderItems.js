export function renderItems(items, activeItemId, container, onClickFn) {
  container.innerHTML = '';
  items.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'item-card' + (item.id === activeItemId ? ' active' : '');

    const colorBorder = item.border ? 'border:0.5px solid #ccc;' : '';
    card.innerHTML =
      `<div class="item-color" style="background:${item.col};${colorBorder}"></div>` +
      `<div class="item-name">${item.name}</div>` +
      `<div class="item-sub">${item.brand} / ${item.colName}</div>` +
      `<div class="item-price">¥${item.price.toLocaleString()}</div>`;

    card.addEventListener('click', () => onClickFn(item.id));
    container.appendChild(card);
  });
}
