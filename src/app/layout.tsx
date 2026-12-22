import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Suspense } from "react";
import { ContentSkeleton } from "@/components/ui/ContentSkeleton";
import { Footer } from "@/components/layout/Footer";
import { PublicSiteChrome } from "@/components/layout/PublicSiteChrome";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { getSiteSettings } from "@/lib/content";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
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
    <html lang="en" className={manrope.variable}>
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
