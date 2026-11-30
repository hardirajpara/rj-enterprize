import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  CartItem,
  CategorySlug,
  DEFAULT_RETAILER,
  INITIAL_CART,
  PRODUCTS,
  RetailerProfile,
  WholesaleOrder,
  getProductById,
} from '../data/catalog';

export type PageRoute =
  | 'home'
  | 'products'
  | 'product-details'
  | 'cart'
  | 'account'
  | 'about'
  | 'contact';

export interface RouteState {
  page: PageRoute;
  productId?: string;
  category?: CategorySlug;
  query?: string;
  hash?: string;
}

interface OrderSubmissionInput {
  shopName: string;
  ownerName: string;
  mobile: string;
  whatsapp: string;
  email?: string;
  gstin?: string;
  address: string;
  city: string;
  pincode: string;
  notes?: string;
}

interface StoreContextValue {
  route: RouteState;
  navigate: (to: string) => void;
  cart: CartItem[];
  cartCount: number;
  cartTotalUnits: number;
  cartSubtotal: number;
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  retailer: RetailerProfile;
  isAuthenticated: boolean;
  signInRetailer: (mobile: string) => void;
  registerRetailer: (profile: Omit<RetailerProfile, 'verified'>) => void;
  signOutRetailer: () => void;
  orders: WholesaleOrder[];
  submitWholesaleOrder: (input: OrderSubmissionInput) => WholesaleOrder;
  toastMessage: string | null;
  showToast: (message: string) => void;
  dismissToast: () => void;
}

const STORAGE_KEYS = {
  CART: 'rj_enterprise_cart_v1',
  RETAILER: 'rj_enterprise_retailer_v1',
  AUTH: 'rj_enterprise_auth_v1',
  ORDERS: 'rj_enterprise_orders_v1',
};

function parsePathToRoute(fullUrl: string): RouteState {
  const url = new URL(fullUrl, window.location.origin);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  const categoryParam = (url.searchParams.get('category') as CategorySlug | null) || undefined;
  const queryParam = url.searchParams.get('q') || undefined;
  const hash = url.hash ? url.hash.slice(1) : undefined;

  if (pathname === '/' || pathname === '/home') {
    return { page: 'home', hash };
  }
  if (pathname === '/products') {
    return { page: 'products', category: categoryParam || 'all', query: queryParam };
  }
  if (pathname.startsWith('/product/')) {
    const id = decodeURIComponent(pathname.slice('/product/'.length));
    return { page: 'product-details', productId: id || PRODUCTS[0].id };
  }
  if (pathname === '/product-details') {
    const id = url.searchParams.get('id') || PRODUCTS[0].id;
    return { page: 'product-details', productId: id };
  }
  if (pathname === '/cart' || pathname === '/bulk-order') {
    return { page: 'cart', hash };
  }
  if (pathname === '/account') {
    return { page: 'account' };
  }
  if (pathname === '/about') {
    return { page: 'about' };
  }
  if (pathname === '/contact') {
    return { page: 'contact' };
  }
  return { page: 'home' };
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteState>(() => parsePathToRoute(window.location.href));
  const [cart, setCart] = useState<CartItem[]>(() => loadJson<CartItem[]>(STORAGE_KEYS.CART, INITIAL_CART));
  const [retailer, setRetailer] = useState<RetailerProfile>(() =>
    loadJson<RetailerProfile>(STORAGE_KEYS.RETAILER, DEFAULT_RETAILER)
  );
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() =>
    loadJson<boolean>(STORAGE_KEYS.AUTH, true)
  );
  const [orders, setOrders] = useState<WholesaleOrder[]>(() =>
    loadJson<WholesaleOrder[]>(STORAGE_KEYS.ORDERS, [])
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.RETAILER, JSON.stringify(retailer));
    } catch {
      // Ignore
    }
  }, [retailer]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(isAuthenticated));
    } catch {
      // Ignore
    }
  }, [isAuthenticated]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePathToRoute(window.location.href));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const titles: Record<PageRoute, string> = {
      home: 'RJ Enterprise — Patanjali Wholesale & Distribution',
      products: 'Products Catalog — RJ Enterprise',
      'product-details': `${getProductById(route.productId || '')?.name || 'Product Details'} — RJ Enterprise`,
      cart: 'Shopping Cart & Bulk Order — RJ Enterprise',
      account: 'Retailer Account — RJ Enterprise',
      about: 'About Us — RJ Enterprise',
      contact: 'Contact Us — RJ Enterprise',
    };
    document.title = titles[route.page];
  }, [route]);

  useEffect(() => {
    if (route.hash) {
      const targetId = route.hash;
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [route]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const dismissToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback((to: string) => {
    window.history.pushState({}, '', to);
    const next = parsePathToRoute(window.location.href);
    setRoute(next);
    if (next.hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(next.hash!);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity?: number) => {
      const product = getProductById(productId);
      if (!product) return;
      const qtyToAdd = Math.max(product.moq, quantity ?? product.moq);

      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          const increment = quantity ?? product.step;
          return prev.map((item) =>
            item.productId === productId ? { ...item, quantity: item.quantity + increment } : item
          );
        }
        return [...prev, { productId, quantity: qtyToAdd }];
      });

      showToast(`Added ${product.name} (${qtyToAdd} units) to wholesale cart.`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((productId: string, quantity: number) => {
    const product = getProductById(productId);
    if (!product) return;
    const clamped = Math.max(product.moq, Math.round(quantity) || product.moq);
    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity: clamped } : item))
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      if (product) {
        showToast(`Removed ${product.name} from cart.`);
      }
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const signInRetailer = useCallback(
    (mobile: string) => {
      const formatted = mobile.startsWith('+91') ? mobile : `+91 ${mobile.replace(/^0+/, '')}`;
      setRetailer((prev) => ({
        ...prev,
        mobile: formatted,
        whatsapp: formatted,
        verified: true,
      }));
      setIsAuthenticated(true);
      showToast('Signed in to your verified retailer account.');
    },
    [showToast]
  );

  const registerRetailer = useCallback(
    (profile: Omit<RetailerProfile, 'verified'>) => {
      setRetailer({ ...profile, verified: true });
      setIsAuthenticated(true);
      showToast(`Account created for ${profile.shopName}.`);
    },
    [showToast]
  );

  const signOutRetailer = useCallback(() => {
    setIsAuthenticated(false);
    showToast('Signed out of retailer account.');
  }, [showToast]);

  const { cartCount, cartTotalUnits, cartSubtotal } = useMemo(() => {
    let totalUnits = 0;
    let subtotal = 0;
    for (const item of cart) {
      const p = getProductById(item.productId);
      if (p) {
        totalUnits += item.quantity;
        subtotal += p.price * item.quantity;
      }
    }
    return {
      cartCount: cart.length,
      cartTotalUnits: totalUnits,
      cartSubtotal: subtotal,
    };
  }, [cart]);

  const submitWholesaleOrder = useCallback(
    (input: OrderSubmissionInput): WholesaleOrder => {
      const randomDigits = Math.floor(10000 + Math.random() * 89999);
      const order: WholesaleOrder = {
        referenceNumber: `RJE-2026-${randomDigits}`,
        createdAt: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        shopName: input.shopName,
        ownerName: input.ownerName,
        mobile: input.mobile,
        city: input.city,
        itemCount: cart.length,
        totalUnits: cartTotalUnits,
        estimatedTotal: cartSubtotal,
        status: 'Submitted — Pending Stock Confirmation',
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      return order;
    },
    [cart.length, cartSubtotal, cartTotalUnits]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      cart,
      cartCount,
      cartTotalUnits,
      cartSubtotal,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      retailer,
      isAuthenticated,
      signInRetailer,
      registerRetailer,
      signOutRetailer,
      orders,
      submitWholesaleOrder,
      toastMessage,
      showToast,
      dismissToast,
    }),
    [
      route,
      navigate,
      cart,
      cartCount,
      cartTotalUnits,
      cartSubtotal,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      retailer,
      isAuthenticated,
      signInRetailer,
      registerRetailer,
      signOutRetailer,
      orders,
      submitWholesaleOrder,
      toastMessage,
      showToast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
