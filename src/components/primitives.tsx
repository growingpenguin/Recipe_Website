import { useId, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Difficulty } from '../types';
import { difficultyStyles } from '../lib/format';

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function Rule({ className = '' }: { className?: string }) {
  return <div className={`rule ${className}`} aria-hidden="true" />;
}

export function Pill({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'olive' | 'brass';
}) {
  const tones = {
    neutral: 'bg-charcoal/[0.06] text-charcoal-soft',
    olive: 'bg-olive/10 text-olive-deep',
    brass: 'bg-brass/15 text-brass-deep',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.6875rem] font-medium tracking-wide ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function DifficultyBadge({ level }: { level: Difficulty }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.6875rem] font-medium tracking-wide ${difficultyStyles[level]}`}
    >
      {level}
    </span>
  );
}

export function Rating({
  value,
  count,
  className = '',
}: {
  value: number;
  count?: number;
  className?: string;
}) {
  const rounded = Math.round(value * 2) / 2;
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} fill={Math.min(Math.max(rounded - star + 1, 0), 1)} />
        ))}
      </span>
      <span className="text-xs text-stone tabular-nums">
        {value.toFixed(1)}
        {count !== undefined && <span className="ml-1">({count})</span>}
      </span>
      <span className="sr-only">
        Rated {value.toFixed(1)} out of 5
        {count !== undefined ? ` from ${count} reviews` : ''}
      </span>
    </span>
  );
}

function Star({ fill }: { fill: number }) {
  const id = useId();
  return (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop offset={`${fill * 100}%`} stopColor="var(--color-brass)" />
          <stop offset={`${fill * 100}%`} stopColor="var(--color-beige-deep)" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id})`}
        d="M10 1.5l2.47 5.26 5.53.78-4 4.06.95 5.9L10 14.7l-4.95 2.8.95-5.9-4-4.06 5.53-.78L10 1.5z"
      />
    </svg>
  );
}

export function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled,
  className = '',
  ...rest
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'type' | 'onClick'>) {
  const variants = {
    primary:
      'bg-charcoal text-cream hover:bg-brass-deep disabled:hover:bg-charcoal',
    secondary:
      'border border-beige-deep bg-ivory text-charcoal hover:border-brass hover:text-brass-deep',
    ghost: 'text-charcoal-soft hover:text-brass-deep',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 ease-[var(--ease-editorial)] disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: { label: string; to?: string; onClick?: () => void };
}) {
  return (
    <div className="animate-fade flex flex-col items-center rounded-sm border border-dashed border-beige-deep bg-ivory/60 px-8 py-20 text-center">
      <svg viewBox="0 0 48 48" className="mb-6 h-12 w-12 text-beige-deep" aria-hidden="true">
        <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M17 28c2.2-2.6 4.5-3.9 7-3.9s4.8 1.3 7 3.9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="18.5" cy="19.5" r="1.6" fill="currentColor" />
        <circle cx="29.5" cy="19.5" r="1.6" fill="currentColor" />
      </svg>
      <h3 className="mb-2 text-2xl">{title}</h3>
      <p className="max-w-md text-sm leading-relaxed text-stone">{body}</p>
      {action &&
        (action.to ? (
          <Link
            to={action.to}
            className="mt-7 inline-flex rounded-full bg-charcoal px-6 py-3 text-sm font-medium text-cream transition-colors duration-300 hover:bg-brass-deep"
          >
            {action.label}
          </Link>
        ) : (
          <Button className="mt-7" onClick={action.onClick}>
            {action.label}
          </Button>
        ))}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-sm border border-beige-deep/60 bg-ivory">
      <div className="relative aspect-4/3 overflow-hidden bg-beige">
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-ivory/70 to-transparent" />
      </div>
      <div className="space-y-3 p-6">
        <div className="h-3 w-20 rounded-full bg-beige" />
        <div className="h-5 w-3/4 rounded-full bg-beige" />
        <div className="h-3 w-full rounded-full bg-beige" />
        <div className="h-3 w-2/3 rounded-full bg-beige" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-label="Loading recipes"
    >
      {Array.from({ length: count }, (_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <dt className="eyebrow mb-1.5">{label}</dt>
      <dd className="font-display text-lg text-charcoal">{value}</dd>
    </div>
  );
}
