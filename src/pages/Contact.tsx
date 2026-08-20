import { useSeo } from '@/hooks/useSeo';
import { Reveal } from '@/components/ui/Reveal';
import { ContactFormSection } from '@/components/ContactForm/ContactFormSection';
import { ContactInfo } from '@/components/ContactForm/ContactInfo';
import { ServiceAreas } from '@/components/sections/ServiceAreas';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { BUSINESS } from '@/data/business';

export default function Contact() {
  useSeo({
    title: `Contact Us | ${BUSINESS.name}`,
    description:
      'Get in touch with DM Patil Enterprises for appliance repair and installation in Pune. Call, WhatsApp, or submit a service request online.',
  });

  const mapSrc = 'https://www.google.com/maps?q=Pune,Maharashtra&output=embed';

  return (
    <>
      <section className="pt-32 lg:pt-40 pb-16 bg-ink-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(37,99,235,0.3),transparent_50%)]" />
        <div className="container-page relative">
          <Reveal className="max-w-3xl">
            <span className="section-eyebrow text-primary-300">
              <span className="h-px w-6 bg-current opacity-50" /> Contact Us
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Get In Touch With Our Team
            </h1>
            <p className="mt-5 text-lg text-ink-300">
              Have an appliance that needs attention? Call us, send a WhatsApp
              message, or fill out the form below — we'll get back to you within
              minutes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container-page grid lg:grid-cols-2 gap-10 items-start">
          <Reveal>
            <ContactFormSection />
          </Reveal>
          <Reveal delay={150}>
            <ContactInfo />
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 lg:pb-24 bg-white">
        <div className="container-page">
          <Reveal>
            <div className="card overflow-hidden p-0">
              <div className="p-5 border-b border-ink-100">
                <h2 className="text-lg font-bold text-ink-900">Find Us on the Map</h2>
                <p className="text-sm text-ink-500 mt-1">{BUSINESS.address}</p>
              </div>
              <iframe
                title="Office location map"
                src={mapSrc}
                className="w-full h-[360px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <ServiceAreas />
      <Faq />
      <FinalCta />
    </>
  );
}
