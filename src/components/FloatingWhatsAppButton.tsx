import WhatsAppIcon from './WhatsAppIcon';
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 sm:px-5 h-11 sm:h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
    >
      <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
      <span className="text-xs sm:text-[13px] font-medium tracking-[0.02em]">
        Order on WhatsApp
      </span>
    </a>
  );
}
