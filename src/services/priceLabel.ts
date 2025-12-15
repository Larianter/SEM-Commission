export interface PricedItem {
  price: number;
}

export function addPriceLabels<T extends PricedItem>(list: T[]) {
  if (list.length === 0) return list;

  const prices = list.map(i => i.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);

  return list.map(item => {
    const ratio = (item.price - min) / (max - min || 1);

    let label: string;
    if (ratio < 0.2) label = 'very inexpensive';
    else if (ratio < 0.4) label = 'inexpensive';
    else if (ratio < 0.6) label = 'average';
    else if (ratio < 0.8) label = 'expensive';
    else label = 'very expensive';

    return { ...item, label };
  });
}
