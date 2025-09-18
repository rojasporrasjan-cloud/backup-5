// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";
import { LogoProvider } from "@/context/LogoContext";
import dynamic from "next/dynamic";

// Carga del FAB de carrito solo en cliente (evita SSR/hidratación)
const CartFab = dynamic(() => import("@/components/CartFab"), { ssr: false });

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Yo Tengo un Mini Pig Costa Rica",
  description: "Tu nuevo mejor amigo en Costa Rica. Mini pigs para adopción/venta.",
  openGraph: {
    title: "Yo Tengo un Mini Pig Costa Rica",
    description: "Mini pigs con amor y responsabilidad.",
    url: "/",
    siteName: "Yo Tengo un Mini Pig",
    images: [{ url: "/og-home.jpg", width: 1200, height: 630 }],
    locale: "es_CR",
    type: "website",
  },
};

const WHATSAPP_NUMBER = "50672752645";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hola 👋, me interesa adoptar o comprar accesorios para mini pigs."
  )}`;

  return (
    <html lang="es">
      <body className={`${poppins.className} antialiased`}>
        {/* Enlace de salto accesible */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:rounded-md focus:bg-rose-900 focus:text-white focus:px-3 focus:py-2"
        >
          Saltar al contenido
        </a>

        <LogoProvider>
          <div className="min-h-screen bg-[#F4F1EA] text-[#2B2A28]">
            <Navbar />
            <main id="contenido">{children}</main>
            <footer className="border-t mt-12">
              <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-[#6B625B]">
                © {new Date().getFullYear()} Yo Tengo un Mini Pig Costa Rica
              </div>
            </footer>
          </div>

          {/* FAB WhatsApp global */}
          <a
            href={waHref}
            aria-label="Abrir WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700 transition"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20 2H4a2 2 0 00-2 2v17l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2z" />
            </svg>
          </a>

          {/* FAB Carrito (contador) */}
          <CartFab />
        </LogoProvider>
      </body>
    </html>
  );
}
