"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, FormEvent, useRef } from "react";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useAdminGate } from "@/hooks/useAdmins";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { avatars, PigAvatar1 } from "@/components/admin/PigAvatars";

// --- Iconos para una UI más limpia ---
const SearchIcon = () => <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const MenuIcon = () => <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>;
const CloseIcon = () => <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
const WhatsAppIcon = () => <svg fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><path d="M20.52 3.48A11.78 11.78 0 0 0 12.064 0C5.552 0 .293 5.26.293 11.773c0 2.07.54 4.1 1.563 5.89L0 24l6.523-1.82a11.73 11.73 0 0 0 5.54 1.41h.005c6.512 0 11.771-5.26 11.771-11.772a11.69 11.69 0 0 0-3.318-8.338Z" /></svg>;

const NAV_ITEMS = [
  { href: "/adopciones", label: "Adopciones" },
  { href: "/tienda", label: 'Tienda' },
  { href: "/blog", label: "Blog" },
  { href: "/favoritos", label: 'Favoritos' },
];

const WHATSAPP_NUMBER = "50672752645";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { user, userProfile, loading } = useUserProfile();
  const { allowed } = useAdminGate();
  const userMenuRef = useRef<HTMLDivElement>(null);
  
  const CurrentAvatar = userProfile?.avatar ? avatars[userProfile.avatar] : null;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [userMenuRef]);
  
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMobileNav = (href: string) => {
    router.push(href);
    setMobileMenuOpen(false);
  };
  
  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    setMobileMenuOpen(false);
    setSearchQuery('');
  };

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await signOut(auth);
  };

  return (
    <>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-brand-background/80 shadow-md backdrop-blur-lg border-b border-brand-border" : "bg-transparent"}`}>
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex h-16 items-center justify-between">
            {/* --- LOGO --- */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <PigAvatar1 className="h-9 w-9" />
                <span className="hidden sm:inline text-xl font-extrabold tracking-tight text-brand-dark">
                  Yo Tengo un <span className="text-brand-pink">Mini Pig</span>
                </span>
              </Link>
            </div>

            {/* --- NAVEGACIÓN DE ESCRITORIO --- */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} className={`relative text-sm font-semibold transition-colors ${pathname === item.href ? "text-brand-pink" : "text-brand-text-muted hover:text-brand-pink"}`}>
                  {item.label}
                  {pathname === item.href && <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 w-1 bg-brand-pink rounded-full" />}
                </Link>
              ))}
            </nav>

            {/* --- ACCIONES DE ESCRITORIO (BÚSQUEDA, PERFIL, ETC) --- */}
            <div className="flex items-center gap-4">
              {/* --- BARRA DE BÚSQUEDA RESTAURADA --- */}
              <div className="hidden md:block">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar..."
                    className="w-40 rounded-full border border-brand-border bg-white/50 px-3 py-1.5 text-sm transition-all duration-300 focus:w-56 focus:outline-none focus:ring-2 focus:ring-brand-pink"
                  />
                  <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-brand-pink"><SearchIcon /></button>
                </form>
              </div>

              {loading ? (
                <div className="h-9 w-9 bg-gray-200 rounded-full animate-pulse"></div>
              ) : user ? (
                <div className="relative" ref={userMenuRef}>
                  <button onClick={() => setUserMenuOpen(o => !o)} className="block rounded-full transition-transform hover:scale-110 focus:outline-none ring-2 ring-offset-2 ring-transparent focus-visible:ring-brand-pink">
                    {CurrentAvatar ? <CurrentAvatar className="w-9 h-9" /> : <img src={`https://ui-avatars.com/api/?name=${user.displayName || user.email}&background=FFDDEE&color=4F342B`} alt="Avatar" className="w-9 h-9 rounded-full" />}
                  </button>
                  {userMenuOpen && (
                    <div className="animate-slide-down-fade absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1">
                        <div className="px-4 py-2 border-b border-brand-border">
                          <p className="text-sm font-semibold truncate text-brand-dark">{user.displayName || "Usuario"}</p>
                          <p className="text-xs text-brand-text-muted truncate">{user.email}</p>
                        </div>
                        <Link href="/mi-cuenta" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm text-brand-dark hover:bg-brand-background">Mis Expedientes</Link>
                        {allowed && <Link href="/admin" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm text-brand-dark hover:bg-brand-background">Panel de Control</Link>}
                        <Link href="/configuracion" onClick={() => setUserMenuOpen(false)} className="block px-4 py-2 text-sm text-brand-dark hover:bg-brand-background">Configuración</Link>
                        <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-brand-background">Cerrar sesión</button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/login" className="hidden md:block btn-secondary !px-4 !py-1.5 !text-xs">Ingresar</Link>
              )}
              
              <div className="md:hidden">
                <button onClick={() => setMobileMenuOpen(o => !o)} className="p-2 rounded-md text-gray-600 hover:bg-brand-pink-light">
                  {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* --- PANEL DE MENÚ MÓVIL (CON BÚSQUEDA Y WHATSAPP) --- */}
        {mobileMenuOpen && (
          <div className="animate-slide-down-fade md:hidden border-t border-brand-border bg-brand-background/95 backdrop-blur-lg">
            <div className="px-4 pt-4 pb-6 space-y-4">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar productos o cerditos..."
                  className="w-full rounded-full border border-brand-border bg-white px-4 py-2.5 text-sm"
                />
                 <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400"><SearchIcon /></button>
              </form>
              <nav className="flex flex-col space-y-2">
                {NAV_ITEMS.map((item) => (
                  <button key={item.href} onClick={() => handleMobileNav(item.href)} className={`px-3 py-2 text-left rounded-md font-medium ${pathname === item.href ? 'bg-brand-pink-light text-brand-pink-dark' : 'text-brand-dark'}`}>
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="border-t border-brand-border pt-4">
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-md bg-green-500 px-4 py-2.5 font-semibold text-white">
                  <WhatsAppIcon />
                  <span>Contactar por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}