import { MessageCircle } from "lucide-react";
import { useSiteSettings } from "@/hooks/use-site-settings";

export function WhatsAppFAB() {
  const { data: s } = useSiteSettings();
  const number = s?.whatsapp_number?.replace(/\D/g, "");
  if (!number) return null;
  const href = `https://wa.me/${number}?text=${encodeURIComponent("Hi Sarah, I'd like to learn more about a property.")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-black/20 transition hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
