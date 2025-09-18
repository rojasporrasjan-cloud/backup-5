// app/adopciones/page.tsx
"use client";

import { useCallback, useEffect, useState } from "react";
import { collection, getDocs, query, where, orderBy, limit, startAfter, DocumentData, QueryDocumentSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase/client"; 
import PigCard from "@/components/PigCard";
import CardSkeleton from "@/components/CardSkeleton";
import { Pig } from "@/lib/types/pig";

const PAGE_SIZE = 9;

export default function AdopcionesPage() {
  const [pigs, setPigs] = useState<Pig[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastDoc, setLastDoc] = useState<QueryDocumentSnapshot<DocumentData> | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sexFilter, setSexFilter] = useState<'todos' | 'macho' | 'hembra'>('todos');

  const fetchPigs = useCallback(async (lastVisible: QueryDocumentSnapshot<DocumentData> | null = null) => {
    if (!lastVisible) {
        setLoading(true);
        setPigs([]);
    }
    setError(null);

    try {
      // --- CONSULTA CORREGIDA ---
      // Hemos eliminado `where("status", "==", "disponible")` para mostrar todos los cerditos públicos.
      let q = query(
        collection(db, "pigs"),
        where("visibility", "==", "public"),
        orderBy("createdAt", "desc"),
        limit(PAGE_SIZE)
      );

      if (lastVisible) {
        q = query(q, startAfter(lastVisible));
      }

      const snap = await getDocs(q);
      
      let newPigs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Pig));

      // El filtro por sexo se mantiene del lado del cliente para mayor flexibilidad
      if (sexFilter !== 'todos') {
        newPigs = newPigs.filter(pig => pig.sex === sexFilter);
      }
      
      setPigs(prev => lastVisible ? [...prev, ...newPigs] : newPigs);
      setLastDoc(snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null);
      setHasMore(snap.docs.length === PAGE_SIZE);

    } catch (e: any) {
      console.error("Error fetching pigs:", e);
      setError("No se pudieron cargar los cerditos. Revisa tus reglas de Firestore.");
    } finally {
      setLoading(false);
    }
  }, [sexFilter]);

  useEffect(() => {
    fetchPigs();
  }, [fetchPigs]);

  const loadMore = () => { if (hasMore && !loading) fetchPigs(lastDoc); };

  const renderContent = () => {
    if (loading && pigs.length === 0) {
      return (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      );
    }

    if (error) {
      return <div className="text-center py-20 text-red-500">{error}</div>;
    }

    if (pigs.length === 0) {
      return (
        <div className="text-center py-20 rounded-lg bg-white/80 border border-brand-border">
          <p className="text-lg font-semibold text-gray-700">No se encontraron cerditos que coincidan con tu búsqueda.</p>
        </div>
      );
    }

    return (
      <>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {pigs.map((pig) => (<PigCard key={pig.id} pig={pig} />))}
        </div>
        {hasMore && (
          <div className="mt-12 flex justify-center">
            <button onClick={loadMore} disabled={loading} className="btn-secondary">
              {loading ? 'Cargando...' : 'Cargar más'}
            </button>
          </div>
        )}
      </>
    );
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-brand-dark">Adopciones</h1>
        <p className="text-lg text-brand-text-muted mt-1">Conoce a todos nuestros cerditos, ¡los disponibles y los que ya encontraron un hogar!</p>
      </header>

      <div className="mb-8 flex items-center gap-2">
        <span className="text-sm font-medium text-gray-600">Filtrar por:</span>
        <button onClick={() => setSexFilter('todos')} className={`px-3 py-1.5 text-xs font-semibold rounded-full transition ${sexFilter === 'todos' ? 'bg-brand-pink text-white' : 'bg-white hover:bg-brand-pink-light'}`}>
          Todos
        </button>
        <button onClick={() => setSexFilter('macho')} className={`px-3 py-1.5 text-xs font-semibold rounded-full transition ${sexFilter === 'macho' ? 'bg-brand-pink text-white' : 'bg-white hover:bg-brand-pink-light'}`}>
          Machos
        </button>
        <button onClick={() => setSexFilter('hembra')} className={`px-3 py-1.5 text-xs font-semibold rounded-full transition ${sexFilter === 'hembra' ? 'bg-brand-pink text-white' : 'bg-white hover:bg-brand-pink-light'}`}>
          Hembras
        </button>
      </div>
      
      {renderContent()}
    </main>
  );
}