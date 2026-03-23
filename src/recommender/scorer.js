export function scoreItem(item, user, triggerItem) {
  let score = Math.random() * 0.3;
  if (user.prefs.includes(item.cat))                    score += 0.35;
  if (user.brands.includes(item.brand))                 score += 0.25;
  if (triggerItem && item.cat === triggerItem.cat)      score += 0.15;
  return Math.min(score, 0.99);
}

export function getReason(cat) {
  switch (cat) {
    case 'tops':        return '同カテゴリの人気アイテム';
    case 'bottoms':     return 'よく一緒に購入される';
    case 'shoes':       return 'コーディネートに合わせて';
    case 'outerwear':   return 'ブランド嗜好に基づく';
    case 'accessories': return 'このアイテムと相性◎';
    default:            return '協調フィルタリング';
  }
}
