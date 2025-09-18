// app/page.tsx
import Hero from '@/components/home/Hero';
import ValueProps from '@/components/home/ValueProps';
import PigOfTheMonth from '@/components/home/PigOfTheMonth'; // <-- Importamos el nuevo componente
import FeaturedPigs from '@/components/home/FeaturedPigs';
import AdoptionSteps from '@/components/home/AdoptionSteps';
import Testimonials from '@/components/home/Testimonials';
import BlogPreview from '@/components/home/BlogPreview';
import FAQ from '@/components/home/FAQ';
import Newsletter from '@/components/Newsletter';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <Hero />
      <PigOfTheMonth /> {/* <-- Aquí vive nuestro nuevo protagonista */}
      <ValueProps />
      <FeaturedPigs />
      <AdoptionSteps />
      <Testimonials />
      <BlogPreview />
      <FAQ />
      <Newsletter />
      
      {/* CTA Final */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-2xl border border-brand-border bg-gradient-to-r from-rose-100 to-pink-100 p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-dark">
            ¿Listo para conocer a tu mini pig?
          </h2>
          <p className="mt-2 text-brand-text-muted max-w-xl mx-auto">
            Escríbenos por WhatsApp sin compromiso y te guiaremos en cada paso del proceso para encontrar a tu compañero ideal.
          </p>
          <div className="mt-6">
            <a
              href={`https://wa.me/50672752645?text=${encodeURIComponent("Hola 👋, quiero información para adoptar un mini pig 🐷.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Hablar por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}