import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  HandHeart,
  PhoneCall,
  CalendarCheck,
  Search,
  Wrench,
  CheckCircle2,
  ArrowRight,
  Users,
  Award,
  ThumbsUp,
} from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { useReveal } from '@/hooks/useReveal';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { FinalCta } from '@/components/sections/FinalCta';
import { BUSINESS } from '@/data/business';

const PROCESS = [
  { icon: PhoneCall, title: 'Contact Us', desc: 'Call, WhatsApp, or submit a booking form with your appliance details and issue.' },
  { icon: CalendarCheck, title: 'Schedule a Visit', desc: 'We confirm a convenient time slot and dispatch the nearest qualified technician.' },
  { icon: Search, title: 'Appliance Inspection', desc: 'Our technician diagnoses the issue on-site and shares a transparent cost estimate.' },
  { icon: Wrench, title: 'Repair or Installation', desc: 'After your approval, we complete the work using genuine spare parts and proper tools.' },
  { icon: CheckCircle2, title: 'Service Completion', desc: 'We test the appliance, clean up, and back the work with a service warranty.' },
];

const STATS = [
  { icon: Users, value: '12,000+', label: 'Customers Served' },
  { icon: Award, value: '15+', label: 'Years Experience' },
  { icon: ThumbsUp, value: '4.8★', label: 'Customer Rating' },
  { icon: Wrench, value: '25+', label: 'Expert Technicians' },
];

export default function About() {
  useSeo({
    title: `About Us | ${BUSINESS.name}`,
    description:
      'Learn about DM Patil Enterprises — Pune’s trusted home appliance repair company since 2009. Our mission, vision, and professional service approach.',
  });
  const { ref, isVisible } = useReveal();

  return (
    <>
      {/* Hero */}
      <section className="pt-32 lg:pt-40 pb-16 bg-ink-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(37,99,235,0.3),transparent_50%)]" />
        <div className="container-page relative">
          <Reveal className="max-w-3xl">
            <span className="section-eyebrow text-primary-300">
              <span className="h-px w-6 bg-current opacity-50" /> About Us
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Pune's Trusted Name in Home Appliance Repair Since {BUSINESS.established}
            </h1>
            <p className="mt-5 text-lg text-ink-300 leading-relaxed">
              For over 15 years, {BUSINESS.name} has been the go-to service
              partner for thousands of households across Pune and PCMC — delivering
              honest, fast, and reliable appliance repairs at your doorstep.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Intro + image */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <img
              src="https://images.pexels.com/photos/5463575/pexels-photo-5463575.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Certified technician at work"
              loading="lazy"
              className="rounded-3xl shadow-card w-full h-[400px] object-cover"
            />
          </Reveal>
          <Reveal delay={150}>
            <h2 className="text-3xl font-extrabold text-ink-900">Who We Are</h2>
            <p className="mt-4 text-ink-600 leading-relaxed">
              {BUSINESS.name} is a Pune-based home appliance service company
              specializing in the repair, installation, and maintenance of air
              conditioners, washing machines, televisions, refrigerators, and
              microwave ovens. What started as a small two-person workshop in{' '}
              {BUSINESS.established} has grown into a team of 25+ certified
              technicians serving the entire Pune metropolitan region.
            </p>
            <p className="mt-4 text-ink-600 leading-relaxed">
              We believe appliance repair should be simple, transparent, and
              stress-free. That is why we bring the workshop to your doorstep —
              diagnosing, repairing, and testing your appliance in front of you,
              with upfront pricing and genuine spare parts every time.
            </p>
            <div ref={ref} className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS.map((s) => (
                <div key={s.label} className="text-center p-4 rounded-2xl bg-ink-50">
                  <s.icon className="h-6 w-6 text-primary-600 mx-auto" />
                  <p className="text-xl font-extrabold text-ink-900 mt-2">{s.value}</p>
                  <p className="text-xs text-ink-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision / Approach */}
      <section className="py-16 lg:py-24 bg-ink-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Our Foundation"
            title="What Drives Us Every Day"
            subtitle="Our mission, vision, and professional approach shape every service call we take."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: 'Our Mission',
                desc: 'To make appliance repair hassle-free, affordable, and trustworthy for every household in Pune — by delivering same-day doorstep service with genuine parts and honest pricing.',
              },
              {
                icon: Eye,
                title: 'Our Vision',
                desc: 'To be the most trusted and widely-recommended home appliance service company in Maharashtra, known for technical expertise, transparency, and customer-first values.',
              },
              {
                icon: HandHeart,
                title: 'Our Service Approach',
                desc: 'We follow a transparent, no-surprise approach: diagnose first, share a written estimate, get your approval, and only then begin repair — using genuine spare parts backed by warranty.',
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 100} as="article">
                <div className="card p-7 h-full hover:-translate-y-1.5 hover:shadow-glow">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 text-white">
                    <card.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-ink-900">{card.title}</h3>
                  <p className="mt-3 text-sm text-ink-600 leading-relaxed">{card.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-page">
          <SectionHeader
            eyebrow="Our Process"
            title="How Our Service Works"
            subtitle="A simple, transparent five-step process from your first call to a fully repaired appliance."
          />
          <div className="mt-14 relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-ink-200 sm:-translate-x-1/2" />
            <div className="space-y-8 sm:space-y-12">
              {PROCESS.map((step, i) => (
                <Reveal key={step.title} delay={i * 100}>
                  <div
                    className={`relative flex flex-col sm:flex-row gap-6 items-start ${
                      i % 2 === 1 ? 'sm:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Node */}
                    <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 z-10">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-glow ring-4 ring-white">
                        <step.icon className="h-6 w-6" />
                      </span>
                      <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-white text-[10px] font-bold ring-2 ring-white">
                        {i + 1}
                      </span>
                    </div>
                    {/* Card */}
                    <div className={`pl-16 sm:pl-0 sm:w-1/2 ${i % 2 === 1 ? 'sm:pl-12' : 'sm:pr-12 sm:text-right'}`}>
                      <div className="card p-6">
                        <h3 className="font-bold text-ink-900">{step.title}</h3>
                        <p className="mt-2 text-sm text-ink-600 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                    <div className="hidden sm:block sm:w-1/2" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={200}>
            <div className="text-center mt-12">
              <Link to="/services" className="btn-primary">
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
