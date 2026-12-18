export const money = (value) => `$${Number(value || 0).toFixed(2)}`;

export const FREE_SHIPPING_THRESHOLD = 75;

export const shippingProgress = (subtotal) =>
  Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));