import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Destination guide not found | HorseBees Travels",
  robots: { index: false, follow: false },
};

export default function DestinationGuideNotFoundPage() {
  notFound();
}
