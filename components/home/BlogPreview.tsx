// components/home/BlogPreview.tsx
import Link from 'next/link';
import { getSortedPostsData } from '@/lib/blog'; // Usamos la función que ya creamos
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function BlogPreview() {
  const latestPosts = getSortedPostsData().slice(0, 3); // Tomamos los 3 más recientes

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl md:text-3xl font-bold text-rose-950">Aprende en nuestro blog</h2>
        <Link href="/blog" className="text-sm text-brand-dark hover:text-brand-pink underline underline-offset-4">
          Ver todos los artículos
        </Link>
      </div>

      {latestPosts.length > 0 ? (
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group"
            >
              <div className="card h-full p-5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <p className="text-sm text-brand-text-muted">{format(new Date(post.date), "d 'de' MMMM, yyyy", { locale: es })}</p>
                <h3 className="mt-2 font-bold text-lg text-brand-dark group-hover:text-brand-pink transition-colors">{post.title}</h3>
                <p className="mt-2 text-sm text-brand-text-muted flex-grow">{post.excerpt}</p>
                <span className="mt-4 block text-sm font-semibold text-brand-pink">Leer artículo →</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-6 text-center py-10 rounded-lg bg-white/80 border border-brand-border">
          <p className="text-gray-500">Aún no hay artículos en el blog.</p>
        </div>
      )}
    </section>
  );
}