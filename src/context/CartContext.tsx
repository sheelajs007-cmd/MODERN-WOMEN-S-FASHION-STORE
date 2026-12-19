import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, Product, Size } from '../types';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../utils/format';
import { useToast } from './ToastContext';

const CART_STORAGE_KEY = 'elora_cart_v1';
const PROMO_STORAGE_KEY = 'elora_promo_v1';

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  promoCode: string;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: Product, size: Size, color: string, quantity?: number, openBag?: boolean) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [promoCode, setPromoCode] = useState<string>(() => {
    try {
      return window.localStorage.getItem(PROMO_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const { showToast } = useToast();

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [items]);

  useEffect(() => {
    try {
      if (promoCode) {
        window.localStorage.setItem(PROMO_STORAGE_KEY, promoCode);
      } else {
        window.localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage issues
    }
  }, [promoCode]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addToCart = useCallback(
    (product: Product, size: Size, color: string, quantity = 1, openBag = true) => {
      const key = `${product.id}__${size}__${color}`;
      setItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: Math.min(10, i.quantity + quantity) } : i
          );
        }
        return [...prev, { key, product, size, color, quantity: Math.min(10, quantity) }];
      });
      showToast(`Added ${product.name} (${size}) to your bag`);
      if (openBag) {
        setIsDrawerOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      setItems((prev) => {
        const found = prev.find((i) => i.key === key);
        if (found) {
          showToast(`Removed ${found.product.name} from bag`, 'info');
        }
        return prev.filter((i) => i.key !== key);
      });
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, quantity: Math.min(10, quantity) } : i))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode('');
  }, []);

  const applyPromoCode = useCallback((rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (code === 'ELORA10' || code === 'WELCOME10') {
      setPromoCode(code);
      return { success: true, message: `Demo privilege code ${code} applied (10% off).` };
    }
    return {
      success: false,
      message: 'Unrecognized code. Try demo code ELORA10 for 10% off.',
    };
  }, []);

  const removePromoCode = useCallback(() => {
    setPromoCode('');
  }, []);

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discount = promoCode ? Math.round(subtotal * 0.1) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping =
      items.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const total = afterDiscount + shipping;
    return { itemCount, subtotal, discount, shipping, total };
  }, [items, promoCode]);

  const value = useMemo(
    () => ({
      items,
      isDrawerOpen,
      promoCode,
      openDrawer,
      closeDrawer,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyPromoCode,
      removePromoCode,
      ...totals,
    }),
    [
      items,
      isDrawerOpen,
      promoCode,
      openDrawer,
      closeDrawer,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyPromoCode,
      removePromoCode,
      totals,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
