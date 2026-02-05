import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { LanguageProvider } from '@/contexts/LanguageContext';
import './globals.css';

// Configuración optimizada de Inter con subsets y display swap
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  preload: true,
});

export const metadata: Metadata = {
  title: "Tu Empresa - Soluciones Digitales a Medida",
  description: "Desarrollamos soluciones digitales personalizadas: Web, App, SaaS o lo que imagines. Tu idea, en línea.",
  keywords: ["desarrollo web", "aplicaciones móviles", "saas", "soluciones digitales"],
  authors: [{ name: "Tu Empresa" }],
  creator: "Tu Empresa",
  publisher: "Tu Empresa",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://tuempresa.com'), // Cambia por tu dominio
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Tu Empresa - Soluciones Digitales a Medida",
    description: "Desarrollamos soluciones digitales personalizadas: Web, App, SaaS o lo que imagines.",
    url: 'https://tuempresa.com',
    siteName: 'Tu Empresa',
    images: [
      {
        url: '/og-image.jpg', // Crea esta imagen 1200x630px
        width: 1200,
        height: 630,
        alt: 'Tu Empresa - Soluciones Digitales',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Tu Empresa - Soluciones Digitales a Medida",
    description: "Desarrollamos soluciones digitales personalizadas: Web, App, SaaS o lo que imagines.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Meta tags para la barra del navegador y PWA */}
        <meta name="theme-color" content="#020408" />
        <meta name="msapplication-navbutton-color" content="#020408" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        
        {/* Meta tags adicionales importantes */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        
        {/* Favicon y iconos */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/logo.svg" />
      </head>
      <body className={`${inter.variable} font-inter antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
