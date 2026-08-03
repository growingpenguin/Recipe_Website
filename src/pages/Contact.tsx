import { useState, type FormEvent } from 'react';
import { Button } from '../components/primitives';
import { CheckIcon, InstagramIcon, YouTubeIcon, PinterestIcon } from '../components/icons';
import { usePageTitle } from '../hooks/usePageTitle';

type Field = 'name' | 'email' | 'subject' | 'message';
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const subjects = [
  'A question about a recipe',
  'Something went wrong in my kitchen',
  'Recipe testing and feedback',
  'Press and partnerships',
  'Something else',
];

const initial: Values = { name: '', email: '', subject: subjects[0]!, message: '' };

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please tell us your name.';
  if (!values.email.trim()) errors.email = 'We need an email address to reply to.';
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = 'That address does not look quite right.';
  if (!values.subject) errors.subject = 'Please choose a subject.';
  if (values.message.trim().length < 20)
    errors.message = 'A little more detail will help us give you a useful answer (20 characters minimum).';
  return errors;
}

export function Contact() {
  usePageTitle('Contact');

  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first problem so keyboard and screen-reader users
      // are taken straight to it rather than hunting for the message.
      const firstField = Object.keys(found)[0] as Field;
      document.getElementById(firstField)?.focus();
      return;
    }

    setStatus('submitting');
    // No backend is wired up in this demonstration build; the submission is
    // simulated so the success and error states are both reachable.
    await new Promise((resolve) => setTimeout(resolve, 800));
    setStatus('sent');
    setValues(initial);
  }

  if (status === 'sent') {
    return (
      <div className="mx-auto max-w-2xl px-5 py-32 text-center sm:px-8">
        <span className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-olive text-ivory">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h1 className="mb-5 text-4xl sm:text-5xl">Thank you — that has reached us</h1>
        <p className="mb-10 text-lg leading-relaxed text-charcoal-soft">
          We read everything, and we answer most things within two working days. If your question
          is about a recipe going wrong, do tell us what your pan and hob are like — it is usually
          the answer.
        </p>
        <Button onClick={() => setStatus('idle')} variant="secondary">
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <>
      <header className="mx-auto max-w-7xl px-5 pt-14 pb-12 sm:px-8 sm:pt-20 lg:px-12">
        <p className="eyebrow mb-4">Get in touch</p>
        <h1 className="max-w-3xl text-5xl leading-[1.08] sm:text-6xl">
          Tell us what went wrong, or what went right
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal-soft">
          Questions about a recipe, a technique that will not behave, or a suggestion for
          something you would like written up — all welcome.
        </p>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <form onSubmit={onSubmit} noValidate className="space-y-7">
              <Field
                id="name"
                label="Your name"
                error={errors.name}
                value={values.name}
                onChange={(value) => update('name', value)}
                autoComplete="name"
              />

              <Field
                id="email"
                label="Email address"
                type="email"
                error={errors.email}
                value={values.email}
                onChange={(value) => update('email', value)}
                autoComplete="email"
              />

              <div>
                <label htmlFor="subject" className="eyebrow mb-2.5 block">
                  Subject
                </label>
                <select
                  id="subject"
                  value={values.subject}
                  onChange={(event) => update('subject', event.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className="w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3.5 text-[0.9375rem] text-charcoal transition-colors duration-300 outline-none focus:border-brass"
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
                {errors.subject && (
                  <p id="subject-error" className="mt-2 text-sm text-brass-deep">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="eyebrow mb-2.5 block">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={7}
                  value={values.message}
                  onChange={(event) => update('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                  placeholder="Tell us what happened, and what you were hoping would happen instead…"
                  className={`w-full resize-y rounded-sm border bg-ivory px-4 py-3.5 text-[0.9375rem] leading-relaxed text-charcoal transition-colors duration-300 outline-none placeholder:text-stone/60 ${
                    errors.message ? 'border-brass' : 'border-beige-deep focus:border-brass'
                  }`}
                />
                {errors.message ? (
                  <p id="message-error" role="alert" className="mt-2 text-sm text-brass-deep">
                    {errors.message}
                  </p>
                ) : (
                  <p id="message-hint" className="mt-2 text-xs text-stone">
                    The more specific you are, the more useful our answer will be.
                  </p>
                )}
              </div>

              <Button type="submit" disabled={status === 'submitting'} className="w-full sm:w-auto">
                {status === 'submitting' ? 'Sending…' : 'Send message'}
              </Button>
            </form>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-sm border border-beige-deep bg-ivory p-8">
              <h2 className="mb-7 text-2xl">Other ways to reach us</h2>

              <dl className="space-y-6">
                <div>
                  <dt className="eyebrow mb-1.5">General enquiries</dt>
                  <dd>
                    <a
                      href="mailto:hello@gatherandgraze.example"
                      className="text-[0.9375rem] text-charcoal transition-colors hover:text-brass-deep"
                    >
                      hello@gatherandgraze.example
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1.5">Press and partnerships</dt>
                  <dd>
                    <a
                      href="mailto:press@gatherandgraze.example"
                      className="text-[0.9375rem] text-charcoal transition-colors hover:text-brass-deep"
                    >
                      press@gatherandgraze.example
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1.5">Studio</dt>
                  <dd className="text-[0.9375rem] leading-relaxed text-charcoal-soft">
                    Unit 4, Bell Lane Works
                    <br />
                    Spitalfields, London E1
                    <br />
                    United Kingdom
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow mb-1.5">Response time</dt>
                  <dd className="text-[0.9375rem] text-charcoal-soft">
                    Within two working days, Monday to Friday.
                  </dd>
                </div>
              </dl>

              <div className="mt-8 border-t border-beige-deep pt-7">
                <p className="eyebrow mb-4">Follow along</p>
                <ul className="flex gap-3">
                  {[
                    { label: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
                    { label: 'YouTube', href: 'https://youtube.com', Icon: YouTubeIcon },
                    { label: 'Pinterest', href: 'https://pinterest.com', Icon: PinterestIcon },
                  ].map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${label} (opens in a new tab)`}
                        className="inline-flex rounded-full border border-beige-deep p-2.5 text-charcoal-soft transition-colors duration-300 hover:border-brass hover:text-brass-deep"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs leading-relaxed text-stone">
                  Contact details on this page are placeholders for a demonstration project.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow mb-2.5 block">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-sm border bg-ivory px-4 py-3.5 text-[0.9375rem] text-charcoal transition-colors duration-300 outline-none ${
          error ? 'border-brass' : 'border-beige-deep focus:border-brass'
        }`}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-brass-deep">
          {error}
        </p>
      )}
    </div>
  );
}
