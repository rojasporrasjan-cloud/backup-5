'use client';

import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { formatCRC } from '@/lib/format';
import { useMemo, useState } from 'react';

const WHATSAPP_NUMBER = '50672752645';

export default function CartPage() {
  const { items, totalCRC, setQty, remove, clear } = useCart();
  const [couponCode, setCouponCode] = useState('');

  const message = useMemo(() => {
    const lines = [
      '🛒 Pedido desde la Tienda Mini Pig', '',
      ...items.map(it => `• ${it.name} x${it.qty} — Subtotal: ${formatCRC(it.priceCRC * it.qty)}`),
      '',
      `TOTAL: ${formatCRC(totalCRC)}`,
    ];
    return lines.join('\n');
  }, [items, totalCRC]);

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-brand-dark">Tu Carrito</h1>
      
      {items.length === 0 ? (
        <div className="mt-6 text-center py-16 rounded-lg bg-white/80 border border-brand-border">
          <p className="font-semibold">Tu carrito está vacío.</p>
          <Link href="/tienda" className="mt-4 inline-block btn-primary">Ir a la Tienda</Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            {items.map((it) => (
              <div key={it.id} className="card p-4 flex flex-col sm:flex-row justify-between gap-4">
                <div className="flex-grow">
                  <p className="font-bold text-brand-dark">{it.name}</p>
                  <p className="text-sm text-brand-text-muted">
                    {formatCRC(it.priceCRC)} c/u
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-brand-border rounded-full">
                    <button onClick={() => setQty(it.id, it.qty - 1)} className="px-3 py-1 text-lg">-</button>
                    <span className="px-3 text-sm">{it.qty}</span>
                    <button onClick={() => setQty(it.id, it.qty + 1)} className="px-3 py-1 text-lg">+</button>
                  </div>
                  <button onClick={() => remove(it.id)} className="text-xs text-red-500 hover:underline">
                    Quitar
                  </button>
                </div>
                <div className="sm:text-right font-semibold">
                  {formatCRC(it.priceCRC * it.qty)}
                </div>
              </div>
            ))}
          </div>
          
          <div className="lg:col-span-1 card p-6 space-y-4 sticky top-24">
            <h2 className="text-xl font-bold">Resumen del Pedido</h2>
            <div className="space-y-2 text-sm border-t pt-4">
              <div className="flex justify-between">
                <span>Subtotal ({items.length} productos)</span>
                <span>{formatCRC(totalCRC)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-2">
                <span>Total</span>
                <span>{formatCRC(totalCRC)}</span>
              </div>
            </div>

            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center">
              Completar Pedido por WhatsApp
            </a>
            <button onClick={clear} className="w-full text-center text-xs text-gray-500 hover:underline mt-2">
              Vaciar carrito
            </button>
          </div>
        </div>
      )}
    </main>
  );
}