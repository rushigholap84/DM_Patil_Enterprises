import { ArrowRight, Phone, MessageCircle, Calendar, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS, telLink, waLink, TRUST_BADGES } from '@/data/business';
import { useBooking } from '@/context/BookingContext';

export function Hero() {
  const { open: openBooking } = useBooking();
  const waMsg = `Hello ${BUSINESS.name}, I'd like to book a repair service.`;

  return (
    <section className="relative pt-28 lg:pt-36 pb-16 lg:pb-24 overflow-hidden bg-ink-900">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/7347538/pexels-photo-7347538.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt="Technician repairing an air conditioning unit"
          className="h-full w-full object-cover opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-900/90 to-primary-900/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(37,99,235,0.35),transparent_55%)]" />
      </div>

      {/* Floating appliance icons */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        <img
          src="https://images.pexels.com/photos/6593607/pexels-photo-6593607.jpeg?auto=compress&cs=tinysrgb&h=300&w=400"
          alt=""
          aria-hidden
          className="absolute top-32 right-[8%] w-44 rounded-2xl shadow-2xl border-4 border-white/10 animate-float"
        />
        <img
          src="https://images.pexels.com/photos/4700400/pexels-photo-4700400.jpeg?auto=compress&cs=tinysrgb&h=300&w=400"
          alt=""
          aria-hidden
          className="absolute bottom-20 right-[24%] w-36 rounded-2xl shadow-2xl border-4 border-white/10 animate-float"
          style={{ animationDelay: '1.2s' }}
        />
      </div>

      <div className="container-page relative">
        <div className="max-w-3xl">
          {/* Rating pill */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-sm text-white mb-6 animate-fade-in-down">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent-400 text-accent-400" />
              ))}
            </span>
            <span className="font-semibold">{BUSINESS.rating}</span>
            <span className="text-white/70">· {BUSINESS.customersServed.toLocaleString()}+ happy customers</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] animate-fade-in-up">
            Expert Home Appliance Repair &amp;{' '}
            <span className="bg-gradient-to-r from-primary-300 to-accent-400 bg-clip-text text-transparent">
              Installation Services
            </span>
          </h1>

          <p className="mt-5 text-lg text-ink-200 leading-relaxed max-w-2xl animate-fade-in-up [animation-delay:100ms] opacity-0 [animation-fill-mode:forwards]">
            Fast, reliable, and affordable repair services for AC, TV,
            Refrigerator, Washing Machine, and Microwave appliances across Pune
            and PCMC.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-up [animation-delay:200ms] opacity-0 [animation-fill-mode:forwards]">
            <button onClick={openBooking} className="btn-accent text-base px-7 py-4">
              <Calendar className="h-5 w-5" />
              Book a Service
            </button>
            <a href={telLink} className="btn-primary text-base px-7 py-4">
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
              WhatsApp Now
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-in-up [animation-delay:300ms] opacity-0 [animation-fill-mode:forwards]">
            {TRUST_BADGES.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2.5 rounded-xl bg-white/10 backdrop-blur px-3.5 py-3 border border-white/10"
              >
                <badge.icon className="h-5 w-5 text-accent-400 shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-white leading-tight">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 inset-x-0 leading-none">
        <svg viewBox="0 0 1440 80" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
