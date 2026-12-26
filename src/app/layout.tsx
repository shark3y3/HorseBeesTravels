import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { ContentSkeleton } from "@/components/ui/ContentSkeleton";
import { Footer } from "@/components/layout/Footer";
import { PublicSiteChrome } from "@/components/layout/PublicSiteChrome";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { getSiteSettings } from "@/lib/content";
import "./globals.css";

const inter = localFont({
  src: "../../public/fonts/inter-latin-variable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "HorseBees",
  description: "Thoughtful, tailored travel planning.",
};

async function FooterContent() {
  return <Footer settings={await getSiteSettings()} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Suspense fallback={<div aria-hidden="true" />}>
          <SmoothScrollProvider>
            <PublicSiteChrome
              footer={
                <Suspense fallback={<ContentSkeleton variant="footer" />}>
                  <FooterContent />
                </Suspense>
              }
            >
              {children}
            </PublicSiteChrome>
          </SmoothScrollProvider>
        </Suspense>
      </body>
    </html>
  );
}
