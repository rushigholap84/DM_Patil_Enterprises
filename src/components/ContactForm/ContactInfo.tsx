import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react';
import { BUSINESS, telLink, waLink } from '@/data/business';

export function ContactInfo() {
  const waMsg = `Hello ${BUSINESS.name}, I'd like to enquire about a repair service.`;
  const items = [
    {
      icon: Phone,
      label: 'Phone Number',
      value: BUSINESS.phoneDisplay,
      href: telLink,
      color: 'text-primary-600 bg-primary-50',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: BUSINESS.whatsappDisplay,
      href: waLink(waMsg),
      external: true,
      color: 'text-[#1da851] bg-green-50',
    },
    {
      icon: Mail,
      label: 'Email Address',
      value: BUSINESS.email,
      href: `mailto:${BUSINESS.email}`,
      color: 'text-accent-600 bg-accent-50',
    },
    {
      icon: MapPin,
      label: 'Office Address',
      value: BUSINESS.address,
      color: 'text-error-600 bg-error-50',
    },
    {
      icon: Clock,
      label: 'Working Hours',
      value: BUSINESS.hours,
      color: 'text-success-600 bg-success-50',
    },
  ];

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const content = (
          <div className="card p-5 flex items-start gap-4 hover:border-primary-200 hover:shadow-card transition-all">
            <span className={`flex h-12 w-12 items-center justify-center rounded-xl shrink-0 ${item.color}`}>
              <item.icon className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                {item.label}
              </p>
              <p className="text-ink-900 font-medium mt-0.5 break-words">{item.value}</p>
            </div>
          </div>
        );
        return item.href ? (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
          >
            {content}
          </a>
        ) : (
          <div key={item.label}>{content}</div>
        );
      })}
    </div>
  );
}
