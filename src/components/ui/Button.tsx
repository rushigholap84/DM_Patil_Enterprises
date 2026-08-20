import { type ReactNode } from 'react';
import {
  Phone,
  MessageCircle,
  Calendar,
  X,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { BUSINESS, telLink, waLink } from '@/data/business';
import { cn } from '@/utils/cn';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'accent' | 'outline' | 'whatsapp' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  icon?: ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  href,
  onClick,
  type = 'button',
  disabled,
  icon,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 disabled:opacity-60 disabled:cursor-not-allowed';
  const variants = {
    primary:
      'bg-primary-600 text-white hover:bg-primary-700 shadow-card hover:shadow-glow focus:ring-primary-200 hover:-translate-y-0.5',
    accent:
      'bg-accent-500 text-white hover:bg-accent-600 shadow-card hover:shadow-glowAccent focus:ring-accent-200 hover:-translate-y-0.5',
    outline:
      'border-2 border-primary-600 text-primary-700 hover:bg-primary-50 focus:ring-primary-200',
    whatsapp:
      'bg-[#25D366] text-white hover:bg-[#1da851] shadow-card hover:shadow-lg focus:ring-green-200 hover:-translate-y-0.5',
    ghost: 'text-ink-600 hover:bg-ink-100 hover:text-ink-900',
  };
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3.5 text-sm',
    lg: 'px-7 py-4 text-base',
  };
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {icon}
        {children}
      </a>
    );
  }
  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {icon}
      {children}
    </button>
  );
}

export function CallButton({
  size = 'md',
  variant = 'primary',
  className,
  children = 'Call Now',
  showIcon = true,
}: {
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
  className?: string;
  children?: ReactNode;
  showIcon?: boolean;
}) {
  return (
    <Button
      href={telLink}
      variant={variant}
      size={size}
      className={className}
      icon={showIcon ? <Phone className="h-4 w-4" /> : undefined}
    >
      {children}
    </Button>
  );
}

export function WhatsAppButton({
  size = 'md',
  className,
  children = 'WhatsApp',
  message = `Hello ${BUSINESS.name}, I'd like to enquire about a repair service.`,
  showIcon = true,
}: {
  size?: ButtonProps['size'];
  className?: string;
  children?: ReactNode;
  message?: string;
  showIcon?: boolean;
}) {
  return (
    <Button
      href={waLink(message)}
      variant="whatsapp"
      size={size}
      className={className}
      icon={showIcon ? <MessageCircle className="h-4 w-4" /> : undefined}
    >
      {children}
    </Button>
  );
}

export function BookButton({
  size = 'md',
  variant = 'accent',
  className,
  children = 'Book a Service',
  onClick,
}: {
  size?: ButtonProps['size'];
  variant?: ButtonProps['variant'];
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={onClick}
      icon={<Calendar className="h-4 w-4" />}
    >
      {children}
    </Button>
  );
}

/* Form helpers */
export function Spinner() {
  return <Loader2 className="h-4 w-4 animate-spin" />;
}

export function SuccessCheck() {
  return <CheckCircle2 className="h-5 w-5 text-success-600" />;
}

export function CloseIcon() {
  return <X className="h-5 w-5" />;
}
