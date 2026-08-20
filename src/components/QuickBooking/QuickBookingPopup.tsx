import { useEffect } from 'react';
import { X, Wrench, Clock, ShieldCheck } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';
import { useScrollLock } from '@/hooks/useReveal';
import { LeadForm } from '@/components/forms/LeadForm';

export function QuickBookingPopup() {
  const { isOpen, close } = useBooking();
  useScrollLock(isOpen);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Quick booking form"
    >
      <div
        className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm animate-fade-in"
        onClick={close}
      />
      <div className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] overflow-y-auto animate-fade-in-up">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-primary-600 to-primary-800 text-white px-6 py-5 rounded-t-3xl">
          <button
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
              <Wrench className="h-5 w-5" />
            </span>
            <h2 className="text-xl font-bold text-white">Book a Service</h2>
          </div>
          <p className="text-sm text-primary-100">
            Share a few details and our team will call you back within minutes.
          </p>
          <div className="flex flex-wrap gap-4 mt-3 text-xs text-primary-50">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> Quick response
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" /> No advance payment
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <LeadForm compact />
        </div>
      </div>
    </div>
  );
}
