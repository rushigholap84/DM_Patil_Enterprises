import { Phone, MessageCircle, Zap } from 'lucide-react';
import { BUSINESS, telLink, waLink } from '@/data/business';
import { Reveal } from '@/components/ui/Reveal';

export function EmergencyBanner() {
  const waMsg = `Hello ${BUSINESS.name}, I need an URGENT appliance repair. Please call me back.`;
  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-accent-600 via-accent-500 to-accent-600 px-6 py-10 sm:px-12 sm:py-12 shadow-glowAccent">
            {/* Decorative shapes */}
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
            <div className="absolute -right-20 bottom-0 h-40 w-40 rounded-full bg-white/10" />
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-4 text-white max-w-xl">
                <span className="hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 shrink-0">
                  <Zap className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    Need an urgent repair?
                  </h2>
                  <p className="mt-2 text-white/90 text-base sm:text-lg">
                    Our technicians are ready to help — same-day emergency slots
                    available across Pune &amp; PCMC.
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a href={telLink} className="btn bg-white text-accent-700 px-6 py-3.5 hover:bg-ink-50 shadow-lg hover:-translate-y-0.5">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
                <a
                  href={waLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-ink-900/30 text-white border border-white/30 px-6 py-3.5 hover:bg-ink-900/40 backdrop-blur"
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
