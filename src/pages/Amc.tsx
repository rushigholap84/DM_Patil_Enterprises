import { Check, X, ShieldCheck, FileText } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { FinalCta } from '@/components/sections/FinalCta';
import { PricingCards } from '@/components/PricingCard/PricingCard';
import { AMC_COMPARISON, AMC_PLANS, BUSINESS } from '@/data/business';
import { useBooking } from '@/context/BookingContext';

const TERMS = [
  'AMC contracts are valid for 12 months from the date of activation.',
  'Covered appliances must be in working condition at the time of contract start.',
  'Inspection and maintenance visits are scheduled at mutually convenient times.',
  'Spare parts replaced during visits are billed separately at discounted rates.',
  'AMC does not cover damage caused by misuse, accidents, or natural calamities.',
  'Emergency visits outside working hours may incur nominal additional charges.',
  'Contracts can be renewed annually; no auto-renewal is applied.',
  'Refunds are available on a pro-rata basis within 15 days of activation.',
];

export default function Amc() {
  useSeo({
    title: `AMC Plans | ${BUSINESS.name}`,
    description:
      'Protect your appliances with Annual Maintenance Contracts from DM Patil Enterprises. Basic, Standard, and Premium plans with priority support and discounted spare parts.',
  });
  const { open: openBooking } = useBooking();
  const { features, rows } = AMC_COMPARISON;
  const planNames = AMC_PLANS.map((p) => p.name);

  return (
    <>
      <section className="pt-32 lg:pt-40 pb-16 bg-ink-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(37,99,235,0.3),transparent_50%)]" />
        <div className="container-page relative">
          <Reveal className="max-w-3xl">
            <span className="section-eyebrow text-primary-300">
              <span className="h-px w-6 bg-current opacity-50" /> AMC Plans
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Annual Maintenance Contracts
            </h1>
            <p className="mt-5 text-lg text-ink-300">
              Choose a plan that fits your home. Scheduled maintenance, priority
              support, and genuine spare-part discounts — all year round.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-page">
          <SectionHeader
            eyebrow="Pricing"
            title="Simple, Transparent Pricing"
            subtitle="No hidden charges. Pick the plan that covers your appliances and budget."
          />
          <div className="mt-14">
            <PricingCards />
          </div>
          <Reveal delay={200}>
            <div className="text-center mt-10">
              <button onClick={openBooking} className="btn-accent text-base px-8 py-4">
                Request AMC
              </button>
              <p className="mt-3 text-sm text-ink-500">
                Or call us at{' '}
                <a href={`tel:${BUSINESS.phoneRaw}`} className="font-semibold text-primary-600">
                  {BUSINESS.phoneDisplay}
                </a>{' '}
                to activate your plan instantly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-16 lg:py-24 bg-ink-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Compare Plans"
            title="What's Included in Each Plan"
            subtitle="A side-by-side comparison so you can choose the right coverage with confidence."
          />
          <Reveal delay={100}>
            <div className="mt-10 card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-ink-900 text-white">
                      <th className="text-left px-5 py-4 font-semibold">Features</th>
                      {planNames.map((p) => (
                        <th key={p} className="px-5 py-4 font-bold text-center min-w-[110px]">
                          {p}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {features.map((feature, i) => (
                      <tr
                        key={feature}
                        className={i % 2 === 0 ? 'bg-white' : 'bg-ink-50/50'}
                      >
                        <td className="px-5 py-4 font-medium text-ink-800">{feature}</td>
                        {planNames.map((p) => {
                          const val = (rows as Record<string, string[]>)[p][i];
                          const isNo = val === '—' || val === 'Not included';
                          const isYes = val === 'Yes' || val === 'Included' || val === 'Free';
                          return (
                            <td key={p} className="px-5 py-4 text-center">
                              {isNo ? (
                                <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-ink-100 text-ink-400">
                                  <X className="h-4 w-4" />
                                </span>
                              ) : isYes ? (
                                <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-success-100 text-success-600">
                                  <Check className="h-4 w-4" strokeWidth={3} />
                                </span>
                              ) : (
                                <span className="font-semibold text-ink-800">{val}</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Terms */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-page max-w-3xl">
          <Reveal>
            <div className="flex items-center gap-3 mb-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <FileText className="h-6 w-6" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900">
                Terms &amp; Conditions
              </h2>
            </div>
            <p className="text-ink-500 mb-6">
              Please review the following terms that apply to all AMC plans.
            </p>
            <ul className="space-y-3">
              {TERMS.map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-ink-700">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-100 text-primary-600 shrink-0 mt-0.5">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-800 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-8 w-8 text-primary-200 shrink-0" />
                <p className="font-semibold">Ready to protect your appliances?</p>
              </div>
              <button onClick={openBooking} className="btn bg-white text-primary-700 px-6 py-3 hover:bg-ink-100 shrink-0">
                Request AMC
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
