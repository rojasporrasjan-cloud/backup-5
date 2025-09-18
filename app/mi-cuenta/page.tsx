// app/mi-cuenta/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useUserProfile } from '@/hooks/useUserProfile';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase/client';
import { Pig } from '@/lib/types/pig';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

// --- Componente para la Tarjeta de Cerdito en "Mi Cuenta" ---
const OwnedPigCard = ({ pig }: { pig: Pig }) => (
  <Link href={`/adopciones/${pig.id}`} className="group">
    <div className="card h-full flex items-center gap-4 p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative h-20 w-20 flex-shrink-0 rounded-full overflow-hidden ring-4 ring-white shadow-md">
        <Image
          src={pig.images?.[0] || '/og-pig.jpg'}
          alt={`Foto de ${pig.name}`}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>
      <div>
        <h3 className="font-bold text-lg text-brand-dark group-hover:text-brand-pink transition-colors">{pig.name}</h3>
        <p className="text-sm text-brand-text-muted">Adoptado</p>
        <span className="mt-2 inline-block text-xs font-semibold text-brand-pink group-hover:underline">
          Ver Expediente →
        </span>
      </div>
    </div>
  </Link>
);

// --- Componente Skeleton para la carga ---
const SkeletonCard = () => (
    <div className="card flex items-center gap-4 p-4 animate-pulse">
        <div className="h-20 w-20 flex-shrink-0 rounded-full bg-gray-200"></div>
        <div className="space-y-2">
            <div className="h-5 w-32 rounded bg-gray-200"></div>
            <div className="h-4 w-24 rounded bg-gray-200"></div>
        </div>
    </div>
)


export default function MyAccountPage() {
  const { user, loading: userLoading } = useUserProfile();
  const [ownedPigs, setOwnedPigs] = useState<Pig[]>([]);
  const [loadingPigs, setLoadingPigs] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Si el usuario no ha iniciado sesión, lo redirigimos a la página de login
    if (!userLoading && !user) {
      router.push('/login');
      return;
    }

    if (user) {
      const fetchOwnedPigs = async () => {
        try {
          const pigsRef = collection(db, 'pigs');
          const q = query(
            pigsRef,
            where('ownerId', '==', user.uid),
            orderBy('createdAt', 'desc')
          );
          
          const querySnapshot = await getDocs(q);
          const pigsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Pig));
          setOwnedPigs(pigsData);
        } catch (error) {
          console.error("Error al cargar los expedientes:", error);
        } finally {
          setLoadingPigs(false);
        }
      };
      
      fetchOwnedPigs();
    }
  }, [user, userLoading, router]);

  if (userLoading || loadingPigs) {
    return (
        <main className="mx-auto max-w-4xl px-4 py-10">
            <header className="mb-8">
                <div className="h-8 w-1/2 rounded bg-gray-200 animate-pulse"></div>
                <div className="mt-2 h-5 w-1/3 rounded bg-gray-200 animate-pulse"></div>
            </header>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <SkeletonCard />
                <SkeletonCard />
            </div>
        </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-brand-dark">Mi Cuenta</h1>
        <p className="mt-1 text-lg text-brand-text-muted">
          Hola, {user?.displayName}! Aquí están los expedientes de tus mini pigs.
        </p>
      </header>
      
      <div>
        <h2 className="text-xl font-bold text-brand-dark mb-4">Mis Expedientes</h2>
        {ownedPigs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ownedPigs.map(pig => (
              <OwnedPigCard key={pig.id} pig={pig} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-lg bg-white/80 border border-brand-border">
            <p className="text-lg font-semibold text-gray-700">Aún no has adoptado ningún cerdito.</p>
            <p className="text-sm text-gray-500 mt-2">
              Cuando adoptes uno, su expediente aparecerá aquí.
            </p>
            <div className="mt-6">
              <Link href="/adopciones" className="btn-primary">
                Ver Cerditos Disponibles
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}