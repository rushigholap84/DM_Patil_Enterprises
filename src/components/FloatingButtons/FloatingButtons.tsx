import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS, telLink, waLink } from '@/data/business';

export function FloatingButtons() {
  const waMsg = `Hello ${BUSINESS.name}, I'd like to enquire about a repair service.`;
  return (
    <div className="fixed right-4 bottom-24 lg:bottom-6 z-40 flex flex-col gap-3">
      <a
        href={waLink(waMsg)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
        <MessageCircle className="relative h-6 w-6 sm:h-7 sm:w-7" />
      </a>
      <a
        href={telLink}
        aria-label="Call now"
        className="relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg hover:scale-110 transition-transform"
      >
        <span className="absolute inset-0 rounded-full bg-primary-600 animate-pulse-ring" />
        <Phone className="relative h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </div>
  );
}
