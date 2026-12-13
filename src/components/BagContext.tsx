'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { PRODUCTS, SHIPPING_CONFIG, getFullName, type Product } from '@/data/products';

export interface BagItem {
  slug: string;
  ml: 10 | 20 | 60;
  quantity: number;
}

interface BagContextValue {
  items: BagItem[];
  isOpen: boolean;
  totalCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  openBag: () => void;
  closeBag: () => void;
  addItem: (slug: string, ml: 10 | 20 | 60, qty?: number) => void;
  updateQty: (slug: string, ml: 10 | 20 | 60, delta: number) => void;
  removeItem: (slug: string, ml: 10 | 20 | 60) => void;
  clearBag: () => void;
  resolveProduct: (slug: string) => Product | undefined;
}

const BagContext = createContext<BagContextValue | null>(null);
const STORAGE_KEY = 'calyvra-bag-v2';

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as BagItem[];
        setItems(
          parsed.filter(
            (x) =>
              PRODUCTS.some((p) => p.slug === x.slug) &&
              [10, 20, 60].includes(x.ml) &&
              x.quantity > 0
          )
        );
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const resolveProduct = useCallback(
    (slug: string) => PRODUCTS.find((p) => p.slug === slug),
    []
  );

  const addItem = useCallback((slug: string, ml: 10 | 20 | 60, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.slug === slug && i.ml === ml);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: Math.min(20, next[idx].quantity + qty) };
        return next;
      }
      return [...prev, { slug, ml, quantity: qty }];
    });
    setIsOpen(true);
  }, []);

  const updateQty = useCallback((slug: string, ml: 10 | 20 | 60, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.slug === slug && item.ml === ml
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((slug: string, ml: 10 | 20 | 60) => {
    setItems((prev) => prev.filter((item) => !(item.slug === slug && item.ml === ml)));
  }, []);

  const clearBag = useCallback(() => setItems([]), []);
  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce((sum, item) => {
        const prod = PRODUCTS.find((p) => p.slug === item.slug);
        const variant = prod?.sizes.find((s) => s.ml === item.ml);
        return sum + (variant ? variant.price * item.quantity : 0);
      }, 0),
    [items]
  );

  const shipping =
    subtotal === 0 || subtotal >= SHIPPING_CONFIG.freeAbove ? 0 : SHIPPING_CONFIG.fee;
  const total = subtotal + shipping;

  return (
    <BagContext.Provider
      value={{
        items,
        isOpen,
        totalCount,
        subtotal,
        shipping,
        total,
        openBag,
        closeBag,
        addItem,
        updateQty,
        removeItem,
        clearBag,
        resolveProduct,
      }}
    >
      {children}
    </BagContext.Provider>
  );
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error('useBag must be used inside BagProvider');
  return ctx;
}

export { getFullName };
