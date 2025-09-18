// app/favoritos/page.tsx
'use client';

import Link from 'next/link';
import { useFavorites } from '@/hooks/useFavorites';
import { useProducts } from '@/hooks/useProducts';
import { Product } from '@/lib/types';
import { formatCRC } from '@/lib/format';
import { useCart } from '@/hooks/useCart';

export default function FavoritosPage() {
  const { favorites, toggleFavorite } = useFavorites();
  const { items: allProducts, loading } = useProducts();
  const { add: addToCart } = useCart();

  const favoriteProducts = allProducts.filter(p => favorites.includes(p.id));

  const pickEmoji = (p: Product) => {
    if (p.category === 'Alimento') return '🥣';
    if (p.category === 'Higiene') return '🧴';
    if (p.category === 'Accesorios') return '🧸';
    if (p.category === 'Camas') return '🛏️';
    return '🐷';
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-extrabold text-rose-950">Mis Favoritos ❤️</h1>
      
      {loading && <p className="mt-6">Cargando tus productos favoritos...</p>}

      {!loading && favoriteProducts.length === 0 ? (
        <div className="mt-6 rounded-xl border border-rose-200/60 bg-white/80 p-6 text-center">
          <p className="text-[#5B625B]">Aún no has guardado ningún producto como favorito.</p>
          <div className="mt-4">
            <Link href="/tienda" className="text-sm underline text-rose-900">Explorar la tienda</Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteProducts.map((p) => (
            <article key={p.id} className="rounded-xl border border-rose-200/60 bg-white/80 shadow-sm p-4 flex flex-col group">
              <div className="relative aspect-[4/3] grid place-items-center rounded-lg bg-gradient-to-tr from-rose-100 to-pink-100 text-6xl">
                <span aria-hidden>{pickEmoji(p)}</span>
                <button
                  onClick={() => toggleFavorite(p.id, p.name)}
                  className="absolute top-2 right-2 bg-white/80 rounded-full p-1.5 text-xl text-red-500 transition-transform group-hover:scale-110"
                  aria-label="Quitar de favoritos"
                >
                  ❤️
                </button>
              </div>
              <div className="mt-3 flex-1">
                <h3 className="font-semibold text-rose-950">{p.name}</h3>
                <p className="mt-1 text-sm text-[#6B625B]">{p.short}</p>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-rose-900 font-semibold">{formatCRC(p.priceCRC)}</span>
                <button
                  disabled={!p.inStock}
                  onClick={() => addToCart({ id: p.id, name: p.name, priceCRC: p.priceCRC }, 1)}
                  className={'text-xs px-3 py-2 rounded-md ' + (p.inStock ? 'bg-rose-900 text-white hover:bg-rose-800' : 'bg-gray-300 text-gray-600 cursor-not-allowed')}
                >
                  {p.inStock ? 'Añadir al carrito' : 'Agotado'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}