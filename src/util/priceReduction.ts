export interface ReduciblePrice {
  price: number;
  reduction?: number | null;
}

export function applyReduction(product: ReduciblePrice): number {
  if (!product.reduction || product.reduction <= 0) {
    return product.price;
  }

  return product.price * (1 - product.reduction / 100);
}