import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Wrench, ArrowRight, Calendar } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { FinalCta } from '@/components/sections/FinalCta';
import { SERVICES, BUSINESS } from '@/data/business';
import { useBooking } from '@/context/BookingContext';
import { cn } from '@/utils/cn';

export default function Services() {
  useSeo({
    title: `Our Services | ${BUSINESS.name}`,
    description:
      'AC repair & installation, washing machine, TV, refrigerator, and microwave repair services in Pune. Genuine spare parts, certified technicians, same-day doorstep service.',
  });
  const { hash } = useLocation();
  const { open: openBooking } = useBooking();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <>
      <section className="pt-32 lg:pt-40 pb-16 bg-ink-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(37,99,235,0.3),transparent_50%)]" />
        <div className="container-page relative">
          <Reveal className="max-w-3xl">
            <span className="section-eyebrow text-primary-300">
              <span className="h-px w-6 bg-current opacity-50" /> Our Services
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Complete Appliance Repair &amp; Installation Services
            </h1>
            <p className="mt-5 text-lg text-ink-300">
              From a leaking AC to a flickering TV, our certified technicians
              handle every home appliance with expertise and genuine spare parts.
            </p>
          </Reveal>

          {/* Quick nav chips */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm px-4 py-2 transition-colors"
              >
                <s.icon className="h-4 w-4" />
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {SERVICES.map((service, idx) => (
        <section
          key={service.id}
          id={service.id}
          className={cn('py-16 lg:py-20 scroll-mt-24', idx % 2 === 1 ? 'bg-ink-50' : 'bg-white')}
        >
          <div className="container-page">
            <div className={cn('grid lg:grid-cols-2 gap-10 lg:gap-14 items-center', idx % 2 === 1 && 'lg:flex-row-reverse')}>
              {/* Image */}
              <Reveal className={cn(idx % 2 === 1 && 'lg:order-2')}>
                <div className="relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="rounded-3xl shadow-card w-full h-[380px] object-cover"
                  />
                  <span className="absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/95 shadow-lg text-primary-600">
                    <service.icon className="h-7 w-7" />
                  </span>
                </div>
              </Reveal>

              {/* Content */}
              <Reveal delay={120} className={cn(idx % 2 === 1 && 'lg:order-1')}>
                <span className="section-eyebrow">
                  <span className="h-px w-6 bg-current opacity-50" /> Service {idx + 1}
                </span>
                <h2 className="mt-3 text-3xl font-extrabold text-ink-900">{service.title}</h2>
                <p className="mt-4 text-ink-600 leading-relaxed">{service.description}</p>

                <div className="mt-6 grid sm:grid-cols-2 gap-5">
                  <div>
                    <h3 className="flex items-center gap-2 font-semibold text-ink-900 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-success-500" /> Key Features
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {service.features.slice(0, 4).map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-ink-600">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary-500 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 font-semibold text-ink-900 text-sm">
                      <Wrench className="h-4 w-4 text-accent-500" /> Common Issues
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {service.issues.slice(0, 4).map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-ink-600">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-500 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Process */}
                <div className="mt-6 p-4 rounded-2xl bg-primary-50/60 border border-primary-100">
                  <h3 className="font-semibold text-primary-800 text-sm">Our Service Process</h3>
                  <ol className="mt-2 grid sm:grid-cols-2 gap-x-4 gap-y-1.5">
                    {service.process.map((p, i) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-ink-700">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-white text-[10px] font-bold shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        {p}
                      </li>
                    ))}
                  </ol>
                </div>

                <button onClick={openBooking} className="btn-primary mt-7">
                  <Calendar className="h-4 w-4" />
                  Request Service
                </button>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <FinalCta />
    </>
  );
}
