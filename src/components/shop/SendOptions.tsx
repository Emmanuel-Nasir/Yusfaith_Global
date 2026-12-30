import { MessageCircle } from "lucide-react";
import { SALES_CONTACTS } from "@/data/company";
import { whatsappLink } from "@/lib/requests";

/** Sends a written message to the General Manager (Contact and Real Estate). */
export default function SendOptions({ message }: { message: string }) {
  const manager = SALES_CONTACTS.generalManager;
  return (
    <a
      href={whatsappLink(manager.phone, message, manager.label)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#ef850f] px-6 font-bold text-[#0f1a3d] transition-colors hover:bg-[#ff9a26]"
    >
      <MessageCircle size={18} />
      Send on WhatsApp
    </a>
  );
}
