import { useState, type FormEvent } from 'react';
import { Button } from './primitives';
import { CheckIcon } from './icons';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();

    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus('error');
      setMessage('That address does not look quite right. Check it and try again.');
      return;
    }

    setStatus('submitting');
    setMessage('');

    // No mailing-list provider is wired up in this demonstration build, so the
    // request is simulated. Swap this for a real POST when one exists.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setStatus('success');
    setMessage('You are on the list. The first letter arrives on Sunday.');
    setEmail('');
  }

  return (
    <section className="bg-charcoal text-cream" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <p className="mb-4 text-[0.6875rem] tracking-[0.18em] text-brass uppercase">
          The Sunday letter
        </p>
        <h2 id="newsletter-heading" className="mb-5 text-4xl text-cream sm:text-5xl">
          One recipe, one technique, every Sunday morning
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-[0.9375rem] leading-relaxed text-cream/70">
          No sponsored posts, no fifteen paragraphs before the ingredients. Just something worth
          cooking and the reasoning behind it.
        </p>

        <form onSubmit={onSubmit} noValidate className="mx-auto max-w-md">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={status === 'error'}
                aria-describedby={message ? 'newsletter-message' : undefined}
                disabled={status === 'submitting'}
                className={`w-full rounded-full border bg-cream/[0.06] px-5 py-3.5 text-sm text-cream transition-colors duration-300 outline-none placeholder:text-cream/40 disabled:opacity-60 ${
                  status === 'error'
                    ? 'border-brass'
                    : 'border-cream/20 focus:border-brass'
                }`}
              />
            </div>
            <Button
              type="submit"
              disabled={status === 'submitting'}
              className="shrink-0 bg-brass text-charcoal hover:bg-cream hover:text-charcoal"
            >
              {status === 'submitting' ? 'Signing up…' : 'Subscribe'}
            </Button>
          </div>

          <div
            id="newsletter-message"
            role="status"
            aria-live="polite"
            className="mt-4 min-h-6 text-sm"
          >
            {status === 'success' && (
              <span className="inline-flex items-center gap-2 text-brass">
                <CheckIcon className="h-4 w-4" />
                {message}
              </span>
            )}
            {status === 'error' && <span className="text-brass">{message}</span>}
          </div>
        </form>

        <p className="mt-6 text-xs text-cream/40">
          We will never share your address. Unsubscribe in one click.
        </p>
      </div>
    </section>
  );
}
