'use client';

import { useId, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Eyebrow, Heading, Text } from '@/components/shared/Typography';
import { Button } from '@/components/ui/Button';
import { submitContactForm, type ContactFormValues } from '@/lib/contact';
import { services } from '@/data/services';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

const SCOPE_OPTIONS = ['New project', 'Redesign', 'Ongoing partnership', 'Not sure yet'] as const;

interface FloatingFieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  as?: 'input' | 'textarea';
}

/**
 * Floating-label field, built on the placeholder-shown CSS trick (no JS
 * needed to track focus/fill state) — a real, non-empty `placeholder=" "`
 * is what lets `:not(:placeholder-shown)` distinguish "has content" from
 * "empty and unfocused".
 */
function FloatingField({ label, name, type = 'text', required = false, error, as = 'input' }: FloatingFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const sharedClassName = cn(
    'peer w-full border-b bg-transparent pb-3 pt-7 text-body text-text-primary outline-none transition-colors duration-fast ease-standard placeholder:text-transparent',
    error ? 'border-error/60' : 'border-border/20 focus:border-gold',
  );
  const labelClassName = cn(
    'pointer-events-none absolute left-0 top-7 text-body text-text-muted transition-all duration-fast ease-standard',
    'peer-focus:top-1 peer-focus:text-caption peer-focus:text-gold',
    'peer-[&:not(:placeholder-shown)]:top-1 peer-[&:not(:placeholder-shown)]:text-caption peer-[&:not(:placeholder-shown)]:text-text-secondary',
  );

  return (
    <div className="relative">
      {as === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          placeholder=" "
          required={required}
          rows={4}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(sharedClassName, 'resize-none')}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder=" "
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={sharedClassName}
        />
      )}
      <label htmlFor={id} className={labelClassName}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {error && (
        <p id={errorId} className="mt-2 text-caption text-error">
          {error}
        </p>
      )}
    </div>
  );
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function Contact({ headingLevel = 'h2', className }: { headingLevel?: 'h1' | 'h2'; className?: string } = {}) {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [scope, setScope] = useState<(typeof SCOPE_OPTIONS)[number] | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const values: ContactFormValues = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      company: String(formData.get('company') ?? '').trim(),
      projectType: String(formData.get('projectType') ?? ''),
      scope: scope ?? '',
      message: String(formData.get('message') ?? '').trim(),
    };

    const nextErrors: Record<string, string> = {};
    if (!values.name) nextErrors.name = 'Let us know what to call you.';
    if (!values.email) {
      nextErrors.email = 'An email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'That doesn\u2019t look like a valid email.';
    }
    if (!values.message) nextErrors.message = 'A short description helps us prepare.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    try {
      await submitContactForm(values);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <Section spacing="lg" className={cn('border-t border-border/10', className)}>
        <Container width="content">
          <div className="flex flex-col items-center gap-6 py-12 text-center">
            <CheckCircle2 size={40} strokeWidth={1.25} className="text-gold" />
            <Heading as={headingLevel} size="h3">
              Thank you &mdash; we&rsquo;ve received it.
            </Heading>
            <Text size="lg" className="max-w-md">
              We&rsquo;ll get back to you shortly at the email address you provided.
            </Text>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section spacing="lg" className={cn('border-t border-border/10', className)}>
      <Container width="content">
        <Eyebrow>Contact</Eyebrow>
        <Heading as={headingLevel} size="h2" className="mt-4 max-w-xl text-text-primary">
          Start a project.
        </Heading>
        <Text size="lg" className="mt-6 max-w-lg">
          Tell us what you&rsquo;re working on. A short description is enough to start the conversation &mdash;
          we&rsquo;ll ask the rest.
        </Text>

        <form onSubmit={handleSubmit} noValidate className="mt-16 flex max-w-2xl flex-col gap-10">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
            <FloatingField label="Name" name="name" required error={errors.name} />
            <FloatingField label="Email" name="email" type="email" required error={errors.email} />
            <FloatingField label="Company" name="company" />

            <div className="relative">
              <select
                name="projectType"
                defaultValue=""
                className="peer w-full appearance-none border-b border-border/20 bg-transparent pb-3 pt-7 text-body text-text-primary outline-none transition-colors duration-fast ease-standard focus:border-gold"
              >
                <option value="" disabled>
                  {' '}
                </option>
                {services.map((service) => (
                  <option key={service.slug} value={service.title} className="bg-surface-elevated">
                    {service.title}
                  </option>
                ))}
                <option value="Other" className="bg-surface-elevated">
                  Something else
                </option>
              </select>
              <label className="pointer-events-none absolute left-0 top-1 text-caption text-text-secondary">
                Project type
              </label>
            </div>
          </div>

          <fieldset>
            <legend className="text-caption uppercase tracking-[0.14em] text-text-muted">Project scope</legend>
            <div className="mt-4 flex flex-wrap gap-3">
              {SCOPE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={scope === option}
                  onClick={() => setScope(option)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-body-sm transition-colors duration-fast ease-standard',
                    scope === option
                      ? 'border-gold/50 bg-gold/10 text-gold'
                      : 'border-border/15 text-text-secondary hover:border-border-strong/25 hover:text-text-primary',
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <FloatingField label="Project description" name="message" as="textarea" required error={errors.message} />

          <div className="flex flex-wrap items-center gap-6">
            <Button type="submit" size="lg" disabled={status === 'submitting'}>
              {status === 'submitting' ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending
                </>
              ) : (
                'Send'
              )}
            </Button>
            {status === 'error' && (
              <p className="text-body-sm text-error">Something went wrong &mdash; please try again.</p>
            )}
            <p className="text-caption text-text-muted">or write directly to {siteConfig.contact.email}</p>
          </div>
        </form>
      </Container>
    </Section>
  );
}
