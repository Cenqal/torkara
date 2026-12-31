import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ToastProvider } from "@/components/ui/Toast";
import { ProfileProvider } from "@/components/profile/ProfileContext";
import { SplashLoader } from "@/components/layout/SplashLoader";
import { TkLoader } from "@/components/layout/Loader";
import { NavProgress } from "@/components/layout/NavProgress";
import { CookieBanner } from "@/components/layout/CookieBanner";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://torkara.com"),
  title: "Tòrkárà | Automotive Spare Parts Marketplace",
  description: "Discover, compare and buy quality car, motorcycle and truck spare parts from verified merchants and distributors on Tòrkárà. Shop with confidence.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Tòrkárà",
    locale: "en_NG",
    title: "Tòrkárà | Automotive Spare Parts Marketplace",
    description: "Discover, compare and buy quality car, motorcycle and truck spare parts from verified merchants and distributors on Tòrkárà. Shop with confidence.",
    url: "https://torkara.com/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Tòrkárà logo" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export const viewport: Viewport = { themeColor: "#275EED", colorScheme: "light", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))document.documentElement.classList.add('ios')}catch(e){}",
          }}
        />
      </head>
      <body>
        <ToastProvider><ProfileProvider>
          <SplashLoader />
          <TkLoader />
          <NavProgress />
          {children}
          <CookieBanner />
        </ProfileProvider></ToastProvider>
      </body>
    </html>
  );
}
