export interface ReduciblePrice {
  price: number;
  reductionPercentage?: number | null;
}

export function applyReduction(item: ReduciblePrice): number {
  if (!item.reductionPercentage || item.reductionPercentage <= 0) {
    return item.price;
  }

  return item.price * (1 - item.reductionPercentage / 100);
}