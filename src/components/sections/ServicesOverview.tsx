import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/business';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/sections/SectionHeader';

export function ServicesOverview() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Our Services"
          title="Comprehensive Appliance Services"
          subtitle="From routine servicing to complex repairs and brand-new installations — we cover every major home appliance with certified technicians and genuine spare parts."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={i * 80} as="article">
              <Link
                to={`/services#${service.id}`}
                className="group card overflow-hidden h-full flex flex-col hover:-translate-y-1.5 hover:shadow-glow"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
                  <span className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 shadow-lg text-primary-600">
                    <service.icon className="h-6 w-6" />
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-ink-900 group-hover:text-primary-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed flex-1">
                    {service.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 group-hover:gap-2.5 transition-all">
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
