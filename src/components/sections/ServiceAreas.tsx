import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_AREAS, BUSINESS } from '@/data/business';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/sections/SectionHeader';

export function ServiceAreas() {
  return (
    <section id="service-areas" className="py-16 lg:py-24 bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Service Areas"
          title="Areas We Cover Across Pune & PCMC"
          subtitle="We provide fast doorstep appliance repair across Pune, Pimpri-Chinchwad, and all surrounding localities. Same-day slots available in most areas."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICE_AREAS.map((area, i) => (
            <Reveal key={area.name} delay={i * 60} as="article">
              <div className="group card p-5 h-full flex items-start gap-4 hover:border-primary-200 hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <MapPin className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-bold text-ink-900 flex items-center gap-2">
                    {area.name}
                    <CheckCircle2 className="h-4 w-4 text-success-500" />
                  </h3>
                  <p className="text-sm text-ink-500 mt-1 leading-relaxed">{area.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-10 text-center">
            <p className="text-ink-600">
              Don't see your area? We likely cover it too — give us a call at{' '}
              <a href={`tel:${BUSINESS.phoneRaw}`} className="font-semibold text-primary-600">
                {BUSINESS.phoneDisplay}
              </a>
            </p>
            <Link to="/contact" className="btn-outline mt-4">
              View All Areas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
