import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '@/data/business';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { cn } from '@/utils/cn';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-16 lg:py-24 bg-ink-50">
      <div className="container-page max-w-3xl">
        <SectionHeader
          eyebrow="FAQs"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about our appliance repair services, warranties, and booking process."
        />

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={faq.q} delay={i * 60}>
                <div
                  className={cn(
                    'card overflow-hidden transition-all',
                    isOpen && 'border-primary-200 shadow-card'
                  )}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-ink-900 text-sm sm:text-base">
                      {faq.q}
                    </span>
                    <span
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-lg shrink-0 transition-colors',
                        isOpen ? 'bg-primary-600 text-white' : 'bg-ink-100 text-ink-600'
                      )}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <div
                    className={cn(
                      'grid transition-all duration-300 ease-out',
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 text-sm text-ink-600 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
