import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Suspense } from "react";
import { ContentSkeleton } from "@/components/ui/ContentSkeleton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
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
        <SmoothScrollProvider>
          <Navbar />
          <main data-menu-background id="main-content">
            {children}
          </main>
          <div data-menu-background>
            <Suspense fallback={<ContentSkeleton variant="footer" />}>
              <FooterContent />
            </Suspense>
          </div>
          <div data-menu-background>
            <WhatsAppButton />
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
