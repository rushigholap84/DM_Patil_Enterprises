import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { BUSINESS, telLink, waLink } from '@/data/business';
import { Reveal } from '@/components/ui/Reveal';
import { useBooking } from '@/context/BookingContext';

export function FinalCta() {
  const { open: openBooking } = useBooking();
  const waMsg = `Hello ${BUSINESS.name}, I'd like to book a service.`;
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-primary-700 via-primary-800 to-ink-900 px-6 py-14 sm:px-12 sm:py-16 text-center shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.4),transparent_50%)]" />
            <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/5" />
            <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-white/5" />

            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Need Appliance Repair? Contact {BUSINESS.name} Today.
              </h2>
              <p className="mt-4 text-lg text-primary-100">
                Fast, reliable, and affordable doorstep service across Pune &amp;
                PCMC. Book now and get a technician at your door within hours.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button onClick={openBooking} className="btn-accent text-base px-7 py-4">
                  <Calendar className="h-5 w-5" />
                  Book Service
                </button>
                <a href={telLink} className="btn bg-white text-primary-700 px-7 py-4 hover:bg-ink-100 shadow-lg hover:-translate-y-0.5">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
                <a
                  href={waLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp text-base px-7 py-4"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
