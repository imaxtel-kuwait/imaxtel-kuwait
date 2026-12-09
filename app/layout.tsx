import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
  fallback: ["system-ui", "arial", "sans-serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: "Imaxtel Intl General Trading Co. W.L.L | FMCG Import & Distribution Kuwait | Operating in Kuwait & Dubai UAE",
    template: "%s | Imaxtel Intl General Trading Co. W.L.L"
  },
  description: "Imaxtel Intl General Trading Co. W.L.L is a premier Kuwait-based FMCG import, wholesale distribution, and retail company operating in Kuwait and Dubai, UAE. Sourcing premium food, beverages, basmati rice, and household goods.",
  keywords: [
    "Imaxtel Kuwait",
    "Imaxtel Intl General Trading Co. W.L.L",
    "Imaxtel International Kuwait",
    "FMCG Import Kuwait",
    "Wholesale Distribution Kuwait",
    "Food Stuff Wholesale Kuwait",
    "Shuwaikh Industrial Area Food Wholesale",
    "Al Zibin Complex Salmiya Kuwait",
    "Salmiya Kuwait FMCG",
    "Imaxtel Dubai UAE",
    "IMAXTEL GOODS WHOLESALERS CO. L.L.C",
    "Burj Nahar Mall Dubai",
    "Rice Importers Kuwait",
    "Malabar Food Stuff Kuwait",
    "Manila Supermarket Kuwait Farwaniya",
    "IMAXCLEAN Kuwait",
    "Logistics & SCM Kuwait GCC"
  ],
  metadataBase: new URL("https://imaxtelintl.com"),
  alternates: {
    canonical: "https://imaxtelintl.com",
    languages: {
      "en-KW": "https://imaxtelintl.com",
      "ar-KW": "https://imaxtelintl.com",
      "x-default": "https://imaxtelintl.com"
    }
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Imaxtel Intl General Trading Co. W.L.L | FMCG Leader Kuwait & Dubai UAE",
    description: "Connecting global sourcing with Kuwait & GCC distribution networks. Headquartered in Salmiya, Kuwait, with corporate operations in Dubai, UAE. Discover our divisions: Malabar Food Stuff, Manila Supermarket, and IMAXCLEAN.",
    url: "https://imaxtelintl.com",
    siteName: "Imaxtel Intl General Trading Co. W.L.L Kuwait",
    locale: "en_KW",
    type: "website",
    images: [
      {
        url: "/assets/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Imaxtel Intl General Trading Co. W.L.L Kuwait & Dubai UAE"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Imaxtel Intl General Trading Co. W.L.L Kuwait & Dubai UAE",
    description: "Leading FMCG import, wholesale distribution, and retail group in Kuwait with operations in Dubai UAE.",
    images: ["/assets/images/og-image.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "WholesaleStore"],
    "name": "Imaxtel Intl General Trading Co. W.L.L",
    "alternateName": [
      "IMAxtel Kuwait",
      "Imaxtel International",
      "IMAXTEL GOODS WHOLESALERS CO. L.L.C (Dubai)"
    ],
    "url": "https://imaxtelintl.com",
    "logo": "https://imaxtelintl.com/imaxtellogo.png",
    "description": "Premier FMCG import, wholesale distribution, and retail business group based in Salmiya, Kuwait, with active commercial operations in Dubai, UAE.",
    "address": [
      {
        "@type": "PostalAddress",
        "addressCountry": "KW",
        "addressLocality": "Salmiya",
        "streetAddress": "Office No. 6, 2nd Floor, Al Zibin Complex, Salem Al Mubarak Street, Block 9",
        "name": "Kuwait Corporate Headquarters"
      },
      {
        "@type": "PostalAddress",
        "addressCountry": "AE",
        "addressLocality": "Dubai",
        "streetAddress": "Muteena Street, Burj Nahar Mall, M2 Floor, Office No. A30",
        "name": "Dubai (UAE) Corporate Operations"
      }
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "contactType": "Kuwait Desk & Wholesale Orders",
        "email": "info@imaxtelintl.com",
        "telephone": "+96555859557",
        "areaServed": ["KW", "GCC"],
        "availableLanguage": ["English", "Arabic"]
      },
      {
        "@type": "ContactPoint",
        "contactType": "Dubai & UAE Trade Desk",
        "email": "info@imaxtelintl.com",
        "telephone": "+971588179166",
        "areaServed": ["AE", "GCC"],
        "availableLanguage": ["English", "Arabic"]
      },
      {
        "@type": "ContactPoint",
        "contactType": "careers & HR",
        "email": "hr@imaxtelintl.com",
        "telephone": "+96599738186",
        "areaServed": ["KW", "AE", "GCC"],
        "availableLanguage": ["English", "Arabic"]
      }
    ],
    "sameAs": [
      "https://imaxtelintl.com"
    ]
  };

  return (
    <html lang="en" className={`${poppins.variable} h-full scroll-smooth`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-deep-charcoal selection:bg-primary/20 selection:text-primary">
        <Header />
        <main className="flex-1 flex flex-col relative overflow-hidden">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
