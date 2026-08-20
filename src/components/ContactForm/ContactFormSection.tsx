import { LeadForm } from '@/components/forms/LeadForm';

export function ContactFormSection() {
  return (
    <div className="card p-6 sm:p-8">
      <h3 className="text-xl font-bold text-ink-900">Request a Service</h3>
      <p className="text-sm text-ink-500 mt-1 mb-6">
        Fill in the form below and our team will call you back to confirm your booking.
      </p>
      <LeadForm />
    </div>
  );
}
