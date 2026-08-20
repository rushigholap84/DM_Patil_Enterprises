import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Loader2,
  Send,
} from 'lucide-react';
import {
  APPLIANCE_TYPES,
  SERVICE_TYPES,
  BUSINESS,
  telLink,
} from '@/data/business';
import { supabase } from '@/lib/supabase';
import { cn } from '@/utils/cn';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface BaseProps {
  compact?: boolean;
  onSuccess?: () => void;
  className?: string;
}

export function LeadForm({ compact = false, onSuccess, className }: BaseProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      appliance: String(data.get('appliance') || '').trim(),
      service: String(data.get('service') || '').trim(),
      address: String(data.get('address') || '').trim() || null,
      message: String(data.get('message') || '').trim() || null,
    };

    try {
      const { error } = await supabase.from('leads').insert(payload);
      if (error) throw error;
      setStatus('success');
      form.reset();
      onSuccess?.();
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    }
  }

  if (status === 'success') {
    return (
      <div className={cn('text-center py-8 px-4', className)}>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success-100">
          <CheckCircle2 className="h-9 w-9 text-success-600" />
        </div>
        <h3 className="text-xl font-bold text-ink-900 mb-2">Request Received!</h3>
        <p className="text-ink-600 text-sm mb-6">
          Thank you for reaching out. Our team will call you back within a few
          minutes to confirm your booking. For urgent service, call us directly.
        </p>
        <a href={telLink} className="btn-primary">
          Call {BUSINESS.phoneDisplay}
        </a>
        <button
          onClick={() => setStatus('idle')}
          className="btn-ghost ml-2"
        >
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn('space-y-4', className)}
      noValidate
    >
      <div className={cn('grid', compact ? 'gap-4' : 'sm:grid-cols-2 gap-4')}>
        <Field label="Full Name" required>
          <input
            name="name"
            required
            placeholder="Your name"
            className={inputCls}
          />
        </Field>
        <Field label="Mobile Number" required>
          <input
            name="phone"
            type="tel"
            required
            pattern="[0-9+\s-]{10,15}"
            placeholder="10-digit mobile number"
            className={inputCls}
          />
        </Field>
      </div>

      {!compact && (
        <div className="sm:grid-cols-2 gap-4 grid">
          <Field label="Appliance Type" required>
            <select name="appliance" required className={inputCls} defaultValue="">
              <option value="" disabled>
                Select appliance
              </option>
              {APPLIANCE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Service Required" required>
            <select name="service" required className={inputCls} defaultValue="">
              <option value="" disabled>
                Select service
              </option>
              {SERVICE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
        </div>
      )}

      {compact && (
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Appliance" required>
            <select name="appliance" required className={inputCls} defaultValue="">
              <option value="" disabled>
                Select
              </option>
              {APPLIANCE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Service" required>
            <select name="service" required className={inputCls} defaultValue="">
              <option value="" disabled>
                Select
              </option>
              {SERVICE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
        </div>
      )}

      {!compact && (
        <Field label="Address">
          <input
            name="address"
            placeholder="Your locality / area"
            className={inputCls}
          />
        </Field>
      )}

      {!compact && (
        <Field label="Message">
          <textarea
            name="message"
            rows={3}
            placeholder="Describe the issue (optional)"
            className={cn(inputCls, 'resize-none')}
          />
        </Field>
      )}

      {status === 'error' && (
        <p className="text-sm text-error-600 bg-error-50 rounded-lg px-3 py-2">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary w-full disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Request
          </>
        )}
      </button>
    </form>
  );
}

const inputCls =
  'w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-colors';

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-ink-600 mb-1.5">
        {label}
        {required && <span className="text-accent-500"> *</span>}
      </span>
      {children}
    </label>
  );
}
