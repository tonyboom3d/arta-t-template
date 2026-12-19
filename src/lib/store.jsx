import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CART_KEY = "arta_cart_v1";
const WISH_KEY = "arta_wishlist_v1";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const storedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      const storedWish = JSON.parse(localStorage.getItem(WISH_KEY) || "[]");
      if (Array.isArray(storedCart)) setCart(storedCart);
      if (Array.isArray(storedWish)) setWishlist(storedWish);
    } catch {
      // ignore unreadable storage
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, ready]);

  useEffect(() => {
    if (ready) localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist, ready]);

  const addItem = useCallback((product, { size = null, qty = 1 } = {}) => {
    const label = size?.label || "Standard";
    const key = `${product.slug}::${label}`;
    const unitPrice = size?.price ?? product.price;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) => (item.key === key ? { ...item, qty: item.qty + qty } : item));
      }
      return [
        ...prev,
        {
          key,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          image_key: product.image_key,
          size: label,
          price: unitPrice,
          qty,
        },
      ];
    });
    setLastAdded({
      key,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      image_key: product.image_key,
      size: label,
      price: unitPrice,
      qty,
    });
  }, []);

  const dismissAdded = useCallback(() => setLastAdded(null), []);

  const setQty = useCallback((key, qty) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((item) => item.key !== key)
        : prev.map((item) => (item.key === key ? { ...item, qty } : item))
    );
  }, []);

  const removeItem = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((slug) => {
    setWishlist((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }, []);

  const value = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    return {
      cart,
      subtotal,
      count: cart.reduce((sum, item) => sum + item.qty, 0),
      addItem,
      setQty,
      removeItem,
      clearCart,
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      wishlist,
      toggleWishlist,
      isWished: (slug) => wishlist.includes(slug),
      lastAdded,
      dismissAdded,
      inCart: (slug) => cart.some((item) => item.slug === slug),
    };
  }, [cart, wishlist, cartOpen, addItem, setQty, removeItem, clearCart, toggleWishlist, lastAdded, dismissAdded]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}