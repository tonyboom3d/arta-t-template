const shekel = new Intl.NumberFormat("he-IL", {
  style: "currency",
  currency: "ILS",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export const money = (value) => shekel.format(Number(value || 0));

export const FREE_SHIPPING_THRESHOLD = 299;

export const SHIPPING_FEE = 29;

export const shippingProgress = (subtotal) =>
  Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));