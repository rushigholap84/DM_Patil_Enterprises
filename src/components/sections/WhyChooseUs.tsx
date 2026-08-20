import { WHY_CHOOSE_US } from '@/data/business';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/sections/SectionHeader';

export function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Trusted by Thousands of Homes Across Pune"
          subtitle="We have built our reputation on honest service, skilled technicians, and genuine spare parts — every single visit."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, i) => (
            <Reveal key={item.title} delay={i * 80} as="article">
              <div className="group card p-6 h-full hover:-translate-y-1.5 hover:shadow-glow hover:border-primary-200">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 group-hover:from-primary-600 group-hover:to-primary-700 group-hover:text-white transition-all duration-300">
                  <item.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
