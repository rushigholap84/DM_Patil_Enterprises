import { Link } from 'react-router-dom';
import {
  Wrench,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react';
import { BUSINESS, NAV_LINKS, SERVICES, telLink, waLink } from '@/data/business';
import { useBooking } from '@/context/BookingContext';

export function Footer() {
  const { open: openBooking } = useBooking();
  const waMsg = `Hello ${BUSINESS.name}, I'd like to enquire about a repair service.`;

  return (
    <footer className="bg-ink-900 text-ink-300 pt-16 pb-28 lg:pb-10">
      <div className="container-page">
        <div className="grid gap-10 lg:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white">
                <Wrench className="h-6 w-6" />
              </span>
              <span className="font-display font-extrabold text-white text-lg">
                DM Patil Enterprises
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-ink-400">
              Your trusted partner for home appliance repair and installation
              across Pune and PCMC. Fast, reliable, and affordable doorstep
              service since {BUSINESS.established}.
            </p>
            <div className="flex gap-3 mt-5">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-800 hover:bg-primary-600 text-ink-300 hover:text-white transition-colors"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services#${s.id}`}
                    className="hover:text-primary-400 transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={openBooking}
                  className="hover:text-primary-400 transition-colors"
                >
                  Request a Service
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-primary-400 shrink-0" />
                <a href={telLink} className="hover:text-primary-400">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="h-4 w-4 mt-0.5 text-[#25D366] shrink-0" />
                <a
                  href={waLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-400"
                >
                  {BUSINESS.whatsappDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-primary-400 shrink-0" />
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-primary-400 break-all">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-primary-400 shrink-0" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-primary-400 shrink-0" />
                <span>{BUSINESS.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ink-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-ink-500">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Expert home appliance repair &amp; installation in Pune &amp; PCMC.</p>
        </div>
      </div>
    </footer>
  );
}
