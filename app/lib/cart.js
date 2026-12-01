"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const KEY = "techhub.cart";
export const FREE_DELIVERY_FROM = 300;
export const DELIVERY_FEE = 5;

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY)) || []); } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  }, [items, ready]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((product, qty = 1) => {
    setItems((list) => {
      const found = list.find((i) => i.id === product._id);
      if (found) return list.map((i) => (i.id === product._id ? { ...i, qty: Math.min(10, i.qty + qty) } : i));
      return [...list, { id: product._id, name: product.name, price: product.price, image: product.image, qty }];
    });
    setToast(`“${product.name}” səbətə əlavə olundu`);
  }, []);
  const setQty = useCallback((id, qty) => setItems((list) => (qty <= 0 ? list.filter((i) => i.id !== id) : list.map((i) => (i.id === id ? { ...i, qty: Math.min(10, qty) } : i)))), []);
  const remove = useCallback((id) => setItems((list) => list.filter((i) => i.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
    return { items, ready, add, setQty, remove, clear, count: items.reduce((s, i) => s + i.qty, 0), subtotal, delivery, total: subtotal + delivery };
  }, [items, ready, add, setQty, remove, clear]);

  return (
    <CartContext.Provider value={value}>
      {children}
      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-orange-500/40 bg-zinc-900/95 px-5 py-3 text-sm font-medium text-white shadow-2xl shadow-orange-500/20 backdrop-blur">
          ✓ {toast}
        </div>
      )}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
