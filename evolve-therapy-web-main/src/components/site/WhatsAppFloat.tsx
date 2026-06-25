import { SITE } from "@/lib/site";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href={SITE.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-terracota/40 animate-ping" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-terracota text-cream shadow-lg shadow-marrom/20 transition-transform group-hover:scale-110">
        <MessageCircle size={22} strokeWidth={1.5} />
      </span>
    </a>
  );
}
