import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { telLink, waLink, BUSINESS } from '@/data/business';
import { useBooking } from '@/context/BookingContext';

export function MobileContactBar() {
  const { open: openBooking } = useBooking();
  const waMsg = `Hello ${BUSINESS.name}, I'd like to enquire about a repair service.`;
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-ink-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-3 divide-x divide-ink-100">
        <a
          href={telLink}
          className="flex flex-col items-center justify-center gap-1 py-3 text-primary-700 active:bg-primary-50 transition-colors"
        >
          <Phone className="h-5 w-5" />
          <span className="text-xs font-semibold">Call</span>
        </a>
        <a
          href={waLink(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-3 text-[#1da851] active:bg-green-50 transition-colors"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-xs font-semibold">WhatsApp</span>
        </a>
        <button
          onClick={openBooking}
          className="flex flex-col items-center justify-center gap-1 py-3 text-accent-600 active:bg-accent-50 transition-colors"
        >
          <Calendar className="h-5 w-5" />
          <span className="text-xs font-semibold">Book</span>
        </button>
      </div>
    </div>
  );
}
