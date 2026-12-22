"use client";

import { usePathname } from "next/navigation";

export function WhatsAppButton() {
  const pathname = usePathname();
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  if (number.length < 7 || number.length > 15) return null;

  const message = encodeURIComponent(
    `Hello, I would like to plan a trip. I am contacting you from ${pathname || "/"}.`,
  );

  return (
    <a
      aria-label="Contact us on WhatsApp"
      className="whatsapp-button"
      href={`https://wa.me/${number}?text=${message}`}
      rel="noreferrer"
      target="_blank"
    >
      <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.05 3.84 3.94-1.03A9.95 9.95 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.12-1.13l-.3-.18-2.33.61.62-2.27-.2-.33a8.1 8.1 0 1 1 6.33 3.3Zm4.45-6.07c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.15 1.52.09.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
      </svg>
    </a>
  );
}
