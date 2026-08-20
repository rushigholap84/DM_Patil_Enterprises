import { useEffect, useRef, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS, BUSINESS } from '@/data/business';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { useCountUp, useReveal } from '@/hooks/useReveal';
import { cn } from '@/utils/cn';

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const { ref, isVisible } = useReveal();

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((a) => (a + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const goTo = (i: number) => setActive((i + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-16 lg:py-24 bg-ink-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(37,99,235,0.25),transparent_50%)]" />
      <div className="container-page relative">
        <SectionHeader
          light
          eyebrow="Customer Reviews"
          title="What Our Customers Say"
          subtitle="Real reviews from homeowners across Pune and PCMC who trusted us with their appliances."
        />

        {/* Stats */}
        <div ref={ref} className="mt-10 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          <Stat value={useCountUp(BUSINESS.customersServed, isVisible)} suffix="+" label="Happy Customers" />
          <Stat value={useCountUp(BUSINESS.experienceYears, isVisible)} suffix="+ yrs" label="Experience" />
          <Stat value={useCountUp(BUSINESS.rating * 10, isVisible) / 10} suffix="★" label="Average Rating" />
        </div>

        {/* Carousel */}
        <div
          className="mt-12 relative max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-3xl">
            <div
              ref={trackRef}
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="w-full shrink-0 px-1">
                  <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl">
                    <Quote className="h-10 w-10 text-primary-200" />
                    <p className="mt-4 text-ink-700 text-base sm:text-lg leading-relaxed">
                      "{t.review}"
                    </p>
                    <div className="mt-6 flex items-center justify-between flex-wrap gap-3">
                      <div>
                        <p className="font-bold text-ink-900">{t.name}</p>
                        <p className="text-sm text-ink-500">{t.location}</p>
                      </div>
                      <span className="flex gap-0.5">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-accent-400 text-accent-400" />
                        ))}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Arrows */}
          <button
            onClick={() => goTo(active - 1)}
            aria-label="Previous review"
            className="absolute top-1/2 -translate-y-1/2 -left-3 sm:-left-5 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg text-ink-700 hover:bg-primary-600 hover:text-white transition-colors"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={() => goTo(active + 1)}
            aria-label="Next review"
            className="absolute top-1/2 -translate-y-1/2 -right-3 sm:-right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg text-ink-700 hover:bg-primary-600 hover:text-white transition-colors"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to review ${i + 1}`}
                className={cn(
                  'h-2 rounded-full transition-all',
                  i === active ? 'w-8 bg-primary-400' : 'w-2 bg-white/30 hover:bg-white/50'
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-3xl sm:text-4xl font-extrabold text-white">
        {value.toLocaleString()}
        <span className="text-primary-400">{suffix}</span>
      </p>
      <p className="text-xs sm:text-sm text-ink-400 mt-1">{label}</p>
    </div>
  );
}
