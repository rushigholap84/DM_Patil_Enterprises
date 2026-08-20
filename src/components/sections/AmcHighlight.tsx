import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  TrendingDown,
  Headphones,
  Wrench,
  HeartPulse,
  ArrowRight,
} from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/sections/SectionHeader';

const BENEFITS = [
  { icon: TrendingDown, title: 'Lower Repair Costs', desc: 'Preventive maintenance catches issues early, avoiding expensive breakdowns.' },
  { icon: Headphones, title: 'Priority Support', desc: 'Jump the queue with priority booking and faster response times.' },
  { icon: Wrench, title: 'Preventive Maintenance', desc: 'Scheduled servicing keeps every appliance running at peak efficiency.' },
  { icon: HeartPulse, title: 'Longer Appliance Life', desc: 'Regular care extends the lifespan of your appliances by years.' },
];

export function AmcHighlight() {
  return (
    <section className="py-16 lg:py-24 bg-ink-50">
      <div className="container-page">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              center={false}
              eyebrow="Annual Maintenance Contracts"
              title="Protect Your Appliances with Annual Maintenance Contracts"
              subtitle="One contract, total peace of mind. Keep every appliance in your home running smoothly with scheduled maintenance, priority support, and discounted repairs."
            />
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {BENEFITS.map((b, i) => (
                <Reveal key={b.title} delay={i * 80}>
                  <div className="flex gap-3.5 p-4 rounded-2xl bg-white border border-ink-100 hover:border-primary-200 hover:shadow-card transition-all">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600 shrink-0">
                      <b.icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink-900 text-sm">{b.title}</h3>
                      <p className="text-xs text-ink-500 mt-1 leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={200}>
              <Link to="/amc" className="btn-primary mt-8">
                View AMC Plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/32497161/pexels-photo-32497161.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Technician performing scheduled AC maintenance"
                loading="lazy"
                className="rounded-3xl shadow-card w-full h-[420px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-glow p-5 max-w-[220px] hidden sm:block">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-success-100 text-success-600">
                    <ShieldCheck className="h-7 w-7" />
                  </span>
                  <div>
                    <p className="text-2xl font-extrabold text-ink-900">90+</p>
                    <p className="text-xs text-ink-500">Day service warranty</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
