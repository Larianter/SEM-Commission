export interface PricedItem {
  price: number;
}

export type PriceLabel =
  | 'very inexpensive'
  | 'inexpensive'
  | 'average'
  | 'expensive'
  | 'very expensive';

export function addPriceLabels(item: PricedItem, scannedPrice: number): 
PriceLabel {
  const diffRatio = (item.price - scannedPrice) / scannedPrice;

  if (diffRatio <= -0.2) return 'very inexpensive';
  if (diffRatio <= -0.1) return 'inexpensive';
  if (diffRatio < 0.1) return 'average';
  if (diffRatio < 0.2) return 'expensive';
  return 'very expensive';
}