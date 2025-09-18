// components/Footer.tsx
import Link from 'next/link';
import { PigAvatar1 } from './admin/PigAvatars';

const SocialIcon = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-text-muted hover:text-brand-pink transition-colors">
    {children}
  </a>
);

const FacebookIcon = () => <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg>;
const InstagramIcon = () => <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.644-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z" /></svg>;

export default function Footer() {
  return (
    <footer className="bg-brand-background border-t border-brand-border">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <PigAvatar1 className="h-9 w-9" />
              <span className="text-xl font-extrabold text-brand-dark">Yo Tengo un <span className="text-brand-pink">Mini Pig</span></span>
            </Link>
            <p className="mt-4 text-sm text-brand-text-muted">Criando mini pigs felices en Costa Rica.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-dark">Navegación</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/adopciones" className="text-brand-text-muted hover:text-brand-pink transition-colors">Adopciones</Link></li>
              <li><Link href="/tienda" className="text-brand-text-muted hover:text-brand-pink transition-colors">Tienda</Link></li>
              <li><Link href="/blog" className="text-brand-text-muted hover:text-brand-pink transition-colors">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-dark">Soporte</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/contacto" className="text-brand-text-muted hover:text-brand-pink transition-colors">Contacto</Link></li>
              {/* --- ENLACES A PÁGINAS LEGALES --- */}
              <li><Link href="/politica-de-privacidad" className="text-brand-text-muted hover:text-brand-pink transition-colors">Política de Privacidad</Link></li>
              <li><Link href="/terminos-y-condiciones" className="text-brand-text-muted hover:text-brand-pink transition-colors">Términos y Condiciones</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-brand-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-brand-text-muted">&copy; {new Date().getFullYear()} Yo Tengo un Mini Pig. Todos los derechos reservados.</p>
          <div className="flex space-x-4">
            <SocialIcon href="#"><FacebookIcon /></SocialIcon>
            <SocialIcon href="#"><InstagramIcon /></SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  );
}