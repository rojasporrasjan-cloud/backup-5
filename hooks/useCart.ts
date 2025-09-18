"use client";

import { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';

export type CartItem = {
  id: string;
  name: string;
  priceCRC: number;
  qty: number;
};

const KEY = 'mp_cart_v1';

// Función segura para leer del localStorage
function readCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function useCart() {
  // El estado se inicializa directamente desde el localStorage
  const [items, setItems] = useState<CartItem[]>(readCart());

  // Este efecto sincroniza el estado si el carrito cambia en otra pestaña
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === KEY) {
        setItems(readCart());
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const count = useMemo(() => items.reduce((a, b) => a + b.qty, 0), [items]);
  const totalCRC = useMemo(() => items.reduce((a, b) => a + b.priceCRC * b.qty, 0), [items]);

  const add = useCallback((item: Omit<CartItem, 'qty'>, qty = 1) => {
    const current = readCart();
    const idx = current.findIndex((x) => x.id === item.id);
    if (idx >= 0) {
      current[idx].qty += qty;
    } else {
      current.push({ ...item, qty });
    }
    // Actualizamos tanto el localStorage como el estado local inmediatamente
    localStorage.setItem(KEY, JSON.stringify(current));
    setItems(current);
    toast.success(`🛒 "${item.name}" añadido al carrito`);
  }, []);

  const remove = useCallback((id: string) => {
    const updated = readCart().filter((x) => x.id !== id);
    localStorage.setItem(KEY, JSON.stringify(updated));
    setItems(updated);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    let current = readCart();
    const idx = current.findIndex((x) => x.id === id);
    if (idx < 0) return;

    if (qty <= 0) {
      current = current.filter(item => item.id !== id);
    } else {
      current[idx].qty = qty;
    }
    localStorage.setItem(KEY, JSON.stringify(current));
    setItems(current);
  }, []);

  const clear = useCallback(() => {
    localStorage.setItem(KEY, JSON.stringify([]));
    setItems([]);
    toast('🗑️ Carrito vaciado');
  }, []);

  return { items, count, totalCRC, add, remove, setQty, clear };
}