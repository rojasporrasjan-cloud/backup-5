// components/home/FeaturedPigs.tsx
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase/client';
import { Pig } from '@/lib/types/pig';
import PigCard from '@/components/PigCard'; // Reutilizamos tu PigCard existente
import CardSkeleton from '@/components/CardSkeleton'; // Reutilizamos tu Skeleton

export default function FeaturedPigs() {
  const [pigs, setPigs] = useState<Pig[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedPigs = async () => {
      try {
        const pigsRef = collection(db, 'pigs');
        // Creamos una consulta para obtener los 3 cerditos más recientes que estén disponibles y públicos
        const q = query(
          pigsRef,
          where('visibility', '==', 'public'),
          where('status', '==', 'disponible'),
          orderBy('createdAt', 'desc'),
          limit(3)
        );
        
        const querySnapshot = await getDocs(q);
        const featuredPigs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Pig));
        setPigs(featuredPigs);

      } catch (error) {
        console.error("Error al cargar los cerditos destacados:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedPigs();
  }, []);
  
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-rose-950">Disponibles para Adopción</h2>
          <p className="mt-1 text-[#6B625B]">Nuestros más recientes mini pigs listos para conocerte.</p>
        </div>
        <Link
          href="/adopciones"
          className="hidden sm:inline-flex text-sm px-4 py-2 rounded-md border border-brand-border hover:bg-brand-background text-brand-dark transition-transform hover:scale-105"
        >
          Ver todos
        </Link>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </>
        ) : pigs.length > 0 ? (
          pigs.map((pig) => <PigCard key={pig.id} pig={pig} />)
        ) : (
          <div className="sm:col-span-2 lg:col-span-3 text-center py-10 rounded-lg bg-white/80 border border-brand-border">
            <p className="text-gray-500">No hay cerditos destacados en este momento.</p>
            <p className="text-sm mt-2">¡Vuelve a consultar pronto!</p>
          </div>
        )}
      </div>
    </section>
  );
}