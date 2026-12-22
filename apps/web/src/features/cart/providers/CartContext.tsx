"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/features/products/schema";
import { getCart, saveCart, type CartItem } from "../api";
import { useAuth } from "@/features/auth/providers/AuthContext";

export const MAX_ITEM_QUANTITY = 5;

type CartContextType = {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  canAddMore: (id: number) => boolean;
  cartCount: number;
  subtotal: number;
  loading: boolean;
  error: string | null;
};

const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const userId = user?.id ?? null;
  const userIdRef = useRef(userId);
  userIdRef.current = userId;
  const [items, setItems] = useState<CartItem[]>([]);
  const itemsRef = useRef<CartItem[]>([]);
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const lastSavedRef = useRef("");
  const lastSavedUserIdRef = useRef<string | null>(null);
  const saveQueueRef = useRef<Promise<void>>(Promise.resolve());

  const updateItems = useCallback((nextItems: CartItem[]) => {
    itemsRef.current = nextItems;
    setItems(nextItems);
  }, []);

  useEffect(() => {
    if (authLoading) return;

    let cancelled = false;
    setLoadedUserId(null);
    setLoadError(null);
    setSyncError(null);

    if (!userId) {
      updateItems([]);
      lastSavedRef.current = "[]";
      lastSavedUserIdRef.current = null;
      return () => {
        cancelled = true;
      };
    }

    updateItems([]);

    async function loadUserCart() {
      try {
        const savedItems = await getCart();
        if (cancelled) return;

        updateItems(savedItems);
        lastSavedRef.current = JSON.stringify(savedItems);
        lastSavedUserIdRef.current = userId;
        setLoadedUserId(userId);
      } catch (error) {
        if (cancelled) return;
        setLoadError(
          error instanceof Error ? error.message : "Failed to load your cart"
        );
      }
    }

    void loadUserCart();

    return () => {
      cancelled = true;
    };
  }, [authLoading, updateItems, userId]);

  useEffect(() => {
    if (!userId || loadedUserId !== userId || loadError) return;

    const serializedItems = JSON.stringify(items);
    if (
      lastSavedUserIdRef.current === userId &&
      lastSavedRef.current === serializedItems
    ) {
      return;
    }

    const itemsToSave = items;
    saveQueueRef.current = saveQueueRef.current
      .then(async () => {
        if (userIdRef.current !== userId) return;

        await saveCart(itemsToSave);
        if (userIdRef.current !== userId) return;

        lastSavedRef.current = serializedItems;
        lastSavedUserIdRef.current = userId;
        setSyncError(null);
      })
      .catch((error: unknown) => {
        if (userIdRef.current !== userId) return;
        setSyncError(
          error instanceof Error ? error.message : "Failed to save your cart"
        );
      });
  }, [items, loadedUserId, loadError, userId]);

  function addToCart(product: Product) {
    if (!userId || loadedUserId !== userId || loadError) return;

    const currentItems = itemsRef.current;
    const existingItem = currentItems.find((item) => item.id === product.id);

    if (existingItem) {
      if (existingItem.quantity >= MAX_ITEM_QUANTITY) return;

      updateItems(
        currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
      return;
    }

    updateItems([...currentItems, { ...product, quantity: 1 }]);
  }

  function removeFromCart(id: number) {
    if (!userId || loadedUserId !== userId || loadError) return;
    updateItems(itemsRef.current.filter((item) => item.id !== id));
  }

  function updateQuantity(id: number, quantity: number) {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }

    const clampedQuantity = Math.min(quantity, MAX_ITEM_QUANTITY);

    if (!userId || loadedUserId !== userId || loadError) return;
    updateItems(
      itemsRef.current.map((item) =>
        item.id === id ? { ...item, quantity: clampedQuantity } : item
      )
    );
  }

  function canAddMore(id: number) {
    const item = items.find((i) => i.id === id);
    return !item || item.quantity < MAX_ITEM_QUANTITY;
  }

  const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const loading =
    authLoading || (!!userId && loadedUserId !== userId && !loadError);
  const error = loadError ?? syncError;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        canAddMore,
        cartCount,
        subtotal,
        loading,
        error,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
