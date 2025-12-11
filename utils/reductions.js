export function priceReductions(store) {
    if (0>=store.reductionPercentage || store.reductionPercentage === null) {
        return store.price
    } else {
        return store.price * (store.reductionPercentage/100);
    };
};