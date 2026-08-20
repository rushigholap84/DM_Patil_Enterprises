import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Wrench } from 'lucide-react';
import { NAV_LINKS, BUSINESS, telLink, waLink } from '@/data/business';
import { useBooking } from '@/context/BookingContext';
import { cn } from '@/utils/cn';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { open: openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const waMsg = `Hello ${BUSINESS.name}, I'd like to enquire about a repair service.`;

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-card py-2'
          : 'bg-white/80 backdrop-blur-sm py-3'
      )}
    >
      <nav className="container-page flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-glow transition-transform group-hover:scale-105">
            <Wrench className="h-6 w-6" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display font-extrabold text-ink-900 text-base sm:text-lg">
              DM Patil Enterprises
            </span>
            <span className="text-[11px] font-medium text-primary-600 tracking-wide">
              Appliance Repair &amp; Installation
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="px-3.5 py-2 text-sm font-medium text-ink-700 rounded-lg hover:bg-primary-50 hover:text-primary-700 transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-sm px-4 py-2.5"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a href={telLink} className="btn-primary text-sm px-4 py-2.5">
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-xl text-ink-700 hover:bg-ink-100 transition-colors"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300',
          open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="container-page py-4 border-t border-ink-100">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="block px-4 py-3 rounded-xl text-base font-medium text-ink-800 hover:bg-primary-50 hover:text-primary-700"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-3 mt-4">
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-sm py-3"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a href={telLink} className="btn-primary text-sm py-3">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
          <button
            onClick={() => {
              setOpen(false);
              openBooking();
            }}
            className="btn-accent w-full mt-3 text-sm py-3"
          >
            Book a Service
          </button>
        </div>
      </div>
    </header>
  );
}
