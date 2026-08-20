import { Check, Star } from 'lucide-react';
import { AMC_PLANS, BUSINESS } from '@/data/business';
import { useBooking } from '@/context/BookingContext';
import { cn } from '@/utils/cn';

interface Plan {
  name: string;
  price: number;
  period: string;
  tagline: string;
  highlight: boolean;
  features: string[];
  cta: string;
}

export function PricingCard({ plan }: { plan: Plan }) {
  const { open: openBooking } = useBooking();
  return (
    <div
      className={cn(
        'relative card p-7 flex flex-col h-full transition-all',
        plan.highlight
          ? 'border-primary-500 shadow-glow lg:scale-105 lg:-translate-y-2'
          : 'hover:-translate-y-1 hover:shadow-card'
      )}
    >
      {plan.highlight && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-primary-600 text-white text-xs font-bold px-4 py-1.5 shadow-glow">
          <Star className="h-3.5 w-3.5 fill-current" />
          Most Popular
        </span>
      )}
      <h3 className="text-lg font-bold text-ink-900">{plan.name} Plan</h3>
      <p className="text-sm text-ink-500 mt-1 min-h-[40px]">{plan.tagline}</p>
      <div className="mt-5 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold text-ink-900">
          ₹{plan.price.toLocaleString('en-IN')}
        </span>
        <span className="text-ink-500 text-sm">{plan.period}</span>
      </div>
      <ul className="mt-6 space-y-3 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-ink-700">
            <span
              className={cn(
                'flex h-5 w-5 items-center justify-center rounded-full shrink-0 mt-0.5',
                plan.highlight ? 'bg-primary-100 text-primary-600' : 'bg-success-100 text-success-600'
              )}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <button
        onClick={openBooking}
        className={cn('mt-7 w-full', plan.highlight ? 'btn-primary' : 'btn-outline')}
      >
        {plan.cta}
      </button>
      <p className="mt-3 text-center text-xs text-ink-400">
        Call {BUSINESS.phoneDisplay} to activate
      </p>
    </div>
  );
}

export function PricingCards() {
  return (
    <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
      {AMC_PLANS.map((plan, i) => (
        <div
          key={plan.name}
          className="reveal is-visible"
          style={{ transitionDelay: `${i * 100}ms` }}
        >
          <PricingCard plan={plan} />
        </div>
      ))}
    </div>
  );
}
