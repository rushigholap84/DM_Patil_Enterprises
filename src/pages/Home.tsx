import { Hero } from '@/components/sections/Hero';
import { ServicesOverview } from '@/components/sections/ServicesOverview';
import { EmergencyBanner } from '@/components/sections/EmergencyBanner';
import { AmcHighlight } from '@/components/sections/AmcHighlight';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Testimonials } from '@/components/sections/Testimonials';
import { ServiceAreas } from '@/components/sections/ServiceAreas';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { useSeo } from '@/hooks/useSeo';
import { BUSINESS } from '@/data/business';

export default function Home() {
  useSeo({
    title: `${BUSINESS.name} | Expert Home Appliance Repair & Installation in Pune`,
    description:
      'Fast, reliable, and affordable repair services for AC, TV, Refrigerator, Washing Machine, and Microwave in Pune & PCMC. Same-day doorstep service. Call now!',
    image:
      'https://images.pexels.com/photos/7347538/pexels-photo-7347538.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  });

  return (
    <>
      <Hero />
      <ServicesOverview />
      <EmergencyBanner />
      <AmcHighlight />
      <WhyChooseUs />
      <Testimonials />
      <ServiceAreas />
      <Faq />
      <FinalCta />
    </>
  );
}
