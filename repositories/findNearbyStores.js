
export async function findNearbyStoresWithProducts(em, gtin) {
  return em.find('Products', { gtin });
};

export async function findNearbyStores(em, storeId) {
  return em.find('Stores', { storeId });
};