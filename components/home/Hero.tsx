// components/home/Hero.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { buildWhatsAppLink, trackWhatsAppClick } from '@/lib/whatsapp';

export default function Hero() {
  const waLink = buildWhatsAppLink({ context: 'home-hero' });

  return (
    <section className="relative isolate overflow-hidden">
      {/* Fondo gradiente suave */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-rose-100 via-pink-50 to-[#F4F1EA]" />

      <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
        {/* Texto */}
        <div className="animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-rose-950">
            Tu <span className="text-rose-600">Mini Pig</span> ideal en Costa Rica
          </h1>
          <p className="mt-4 text-lg text-[#5b524c] leading-relaxed">
            Mini pigs criados con amor, socializados y listos para integrarse a tu familia.
            Acompañamiento en alimentación, salud y entrenamiento.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/adopciones"
              className="inline-flex items-center justify-center rounded-md bg-rose-900 text-white px-5 py-3 text-sm font-medium shadow-lg shadow-rose-900/20 hover:bg-rose-800 transition-transform hover:scale-105"
            >
              Ver cerditos disponibles
            </Link>

            <a
              href={waLink}
              onClick={() => trackWhatsAppClick('home-hero')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-rose-300 bg-white/50 backdrop-blur-sm text-rose-900 px-5 py-3 text-sm font-medium hover:bg-rose-50 transition-transform hover:scale-105"
            >
              Hablar por WhatsApp
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[#6B625B]">
            <div className="inline-flex items-center gap-2">
              <span>✅</span> Garantía de salud
            </div>
            <div className="inline-flex items-center gap-2">
              <span>🏡</span> Asesoría post-adopción
            </div>
            <div className="inline-flex items-center gap-2">
              <span>📄</span> Guía de cuidados
            </div>
          </div>
        </div>

        {/* Imagen */}
        <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative mx-auto w-full max-w-[520px] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-rose-200">
            <Image
              src="/hero-pig.webp"
              alt="Mini pig adorable listo para adopción"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          {/* Blob decorativo */}
          <div className="pointer-events-none absolute -z-10 -top-6 -left-6 h-40 w-40 rounded-full bg-rose-200/60 blur-3xl" />
          <div className="pointer-events-none absolute -z-10 -bottom-6 -right-6 h-40 w-40 rounded-full bg-pink-200/60 blur-3xl" />
        </div>
      </div>
    </section>
  );
}