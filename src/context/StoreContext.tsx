import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getProductById } from '../data/catalog';
import type {
  CartItem,
  CompletedOrder,
  PageRoute,
  ProductCategory,
} from '../types';

const CART_STORAGE_KEY = 'sapheira_cart_v1';
const PROMO_CODES: Record<string, number> = {
  SAPHEIRA10: 0.1,
  ATELIER15: 0.15,
};

interface ToastState {
  message: string;
  productName?: string;
  visible: boolean;
}

interface StoreContextValue {
  page: PageRoute;
  selectedProductId: string;
  selectedCategory: ProductCategory;
  searchQuery: string;
  searchOpen: boolean;
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  promoCode: string | null;
  discountRate: number;
  discountAmount: number;
  total: number;
  lastOrder: CompletedOrder | null;
  toast: ToastState;
  navigate: (
    target: PageRoute,
    options?: { productId?: string; category?: ProductCategory; search?: string }
  ) => void;
  setSelectedCategory: (category: ProductCategory) => void;
  setSearchQuery: (query: string) => void;
  setSearchOpen: (open: boolean) => void;
  addToCart: (productId: string, size?: string, quantity?: number) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  setLastOrder: (order: CompletedOrder | null) => void;
  hideToast: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        item &&
        typeof item.productId === 'string' &&
        typeof item.size === 'string' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<PageRoute>('home');
  const [selectedProductId, setSelectedProductId] =
    useState<string>('oval-cut-solitaire');
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<CompletedOrder | null>(null);
  const [toast, setToast] = useState<ToastState>({
    message: '',
    visible: false,
  });

  // Persist cart to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Auto-hide toast after 3.2s
  useEffect(() => {
    if (!toast.visible) return;
    const t = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
    return () => window.clearTimeout(t);
  }, [toast.visible, toast.message, toast.productName]);

  const navigate = useCallback(
    (
      target: PageRoute,
      options?: {
        productId?: string;
        category?: ProductCategory;
        search?: string;
      }
    ) => {
      if (options?.productId) setSelectedProductId(options.productId);
      if (options?.category !== undefined) setSelectedCategory(options.category);
      if (options?.search !== undefined) setSearchQuery(options.search);
      setSearchOpen(false);
      setPage(target);
      if (target !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    []
  );

  const addToCart = useCallback(
    (productId: string, size?: string, quantity = 1) => {
      const product = getProductById(productId);
      const chosenSize = size || product.sizes[0] || 'Standard';
      const qty = Math.max(1, Math.min(20, Math.round(quantity)));

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === product.id && item.size === chosenSize
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(20, updated[idx].quantity + qty),
          };
          return updated;
        }
        return [
          ...prev,
          { productId: product.id, size: chosenSize, quantity: qty },
        ];
      });

      setToast({
        message: 'Added to your bag',
        productName: product.name,
        visible: true,
      });
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, size: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter(
            (item) => !(item.productId === productId && item.size === size)
          )
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: Math.min(20, Math.round(quantity)) }
            : item
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const applyPromoCode = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Enter a privilege code to apply.' };
    }
    if (PROMO_CODES[normalized]) {
      setPromoCode(normalized);
      return {
        ok: true,
        message: `${normalized} applied (${Math.round(
          PROMO_CODES[normalized] * 100
        )}% off).`,
      };
    }
    return {
      ok: false,
      message: 'Code not recognized. Try SAPHEIRA10.',
    };
  }, []);

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
  }, []);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = getProductById(item.productId);
        return sum + product.price * item.quantity;
      }, 0),
    [cart]
  );

  const discountRate = promoCode ? PROMO_CODES[promoCode] || 0 : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const total = Math.max(0, subtotal - discountAmount);

  const value = useMemo(
    () => ({
      page,
      selectedProductId,
      selectedCategory,
      searchQuery,
      searchOpen,
      cart,
      cartCount,
      subtotal,
      promoCode,
      discountRate,
      discountAmount,
      total,
      lastOrder,
      toast,
      navigate,
      setSelectedCategory,
      setSearchQuery,
      setSearchOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      applyPromoCode,
      removePromoCode,
      setLastOrder,
      hideToast,
    }),
    [
      page,
      selectedProductId,
      selectedCategory,
      searchQuery,
      searchOpen,
      cart,
      cartCount,
      subtotal,
      promoCode,
      discountRate,
      discountAmount,
      total,
      lastOrder,
      toast,
      navigate,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      applyPromoCode,
      removePromoCode,
      hideToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
