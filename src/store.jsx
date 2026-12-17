import { createContext, useContext, useEffect, useState } from 'react';
import { products, TAX_RATE, EXPRESS_FEE } from './data.js';

const ShopCtx = createContext(null);
const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => load('se_cart', []));
  const [wish, setWish] = useState(() => load('se_wish', ['1', '5', '3', '6']));
  const [user, setUser] = useState(() => load('se_user', null));
  const [promo, setPromo] = useState(() => load('se_promo', false));
  const [lastOrder, setLastOrder] = useState(() => load('se_last', null));

  useEffect(() => {
    localStorage.setItem('se_cart', JSON.stringify(cart));
    localStorage.setItem('se_wish', JSON.stringify(wish));
    localStorage.setItem('se_user', JSON.stringify(user));
    localStorage.setItem('se_promo', JSON.stringify(promo));
    localStorage.setItem('se_last', JSON.stringify(lastOrder));
  }, [cart, wish, user, promo, lastOrder]);

  const addToCart = (id, qty = 1) =>
    setCart((c) => (c.some((i) => i.id === id)
      ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      : [...c, { id, qty }]));
  const setQty = (id, qty) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);
  const toggleWish = (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  const applyPromo = (code) => {
    const ok = code.trim().toUpperCase() === 'EASE15';
    if (ok) setPromo(true);
    return ok;
  };
  const placeOrder = (order) => { setLastOrder(order); setCart([]); setPromo(false); };

  const items = cart
    .map((i) => ({ ...i, product: products.find((p) => p.id === i.id) }))
    .filter((i) => i.product);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  const value = {
    cart, items, subtotal, count, wish, user, promo, lastOrder,
    addToCart, setQty, removeFromCart, clearCart, toggleWish, applyPromo, placeOrder,
    login: (name, email) => setUser({ name, email }),
    signup: (name, email) => setUser({ name, email }),
    logout: () => setUser(null),
    updateUser: (u) => setUser((x) => ({ ...x, ...u })),
  };
  return <ShopCtx.Provider value={value}>{children}</ShopCtx.Provider>;
}

export const useShop = () => useContext(ShopCtx);

export function totals(subtotal, promo, express) {
  const discount = promo ? subtotal * 0.15 : 0;
  const shipping = express ? EXPRESS_FEE : 0;
  const tax = (subtotal - discount) * TAX_RATE;
  return { discount, shipping, tax, total: subtotal - discount + shipping + tax };
}
