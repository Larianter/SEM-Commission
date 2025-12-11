
import { distanceKm } from '/utils/distance.js';
import { findNearbyStoresWithProducts } from '/repositories/findNearbyStores';
import { addPriceLabels } from '/utils/priceLabels';
import { priceReductions } from '/utils/reductions';
import { findNearbyStores } from '/repositories/findNearbyStores';

export async function findNearby(req, res) {
  const { gtin, latitude, longitude, radiusKm = 10 } = req.body;

  const em = req.app.locals.orm.em.fork();

  const stores = await findNearbyStoresWithProducts(em, gtin);

  const withDistanceAndReducedPrice = stores.map(store => ({
    store: findNearbyStores(store.storeId),
    price: priceReductions(store),
    distanceKm: distanceKm(latitude, longitude, store.latitude, store.longitude)
  }));

  const nearby = withDistanceAndReducedPrice
  .filter(x => x.distanceKm <= radiusKm)
  .sort((a, b) => a.price - b.price);

  const labeled = addPriceLabels(nearby);

  res.json({ results: labeled });
};