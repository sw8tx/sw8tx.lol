import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "../styles/globals.css";

const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Sparkle | Roblox thumbnails, 3D models and scenes",
  description: "Roblox game thumbnails, 3D models and rendered scenes by Sparkle. Open for commissions on Discord: Sparkledev.",
  metadataBase: new URL("https://sw8tx.lol"),
  applicationName: "Sparkle",
  authors: [{ name: "Sparkle", url: "https://sw8tx.lol" }],
  creator: "Sparkle",
  publisher: "Sparkle",
  category: "portfolio",
  keywords: [
    "sw8tx",
    "sw8tx.lol",
    "Sparkle",
    "Sparkledev",
    "Roblox thumbnails",
    "Roblox GFX",
    "Roblox 3D models",
    "Roblox game icons",
    "Roblox renders",
  ],
  alternates: {
    canonical: "https://sw8tx.lol",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Sparkle | Roblox thumbnails, 3D models and scenes",
    description: "Roblox game thumbnails, 3D models and rendered scenes by Sparkle.",
    url: "https://sw8tx.lol",
    siteName: "Sparkle",
    images: [{ url: "/logo-transparent.png", width: 1024, height: 1024, alt: "Sparkle Logo" }],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Sparkle | Roblox thumbnails, 3D models and scenes",
    description: "Roblox game thumbnails, 3D models and rendered scenes by Sparkle.",
    images: ["/logo-transparent.png"],
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "sw8tx | Sparkle",
    alternateName: ["Sparkle", "sw8tx", "sw8tx.lol"],
    url: "https://sw8tx.lol",
    creator: {
      "@type": "Person",
      name: "Sparkle",
      url: "https://sw8tx.lol",
    },
    description:
      "Roblox game thumbnails, 3D models and rendered scenes by Sparkle.",
    inLanguage: ["en", "de"],
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" className={sans.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
