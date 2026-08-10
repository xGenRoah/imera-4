/**
 * Contact form submission seam. No backend is wired up yet — this
 * simulates a network round-trip so the UI's loading/success/error states
 * are real and testable today. Swap the body of this function for a POST
 * to a Next.js Route Handler (e.g. `app/api/contact/route.ts`, which can
 * then call an email provider like Resend server-side) or a form service
 * — the `Contact` component only depends on this function's signature
 * (resolves on success, throws on failure), so the UI never needs to
 * change when a real backend is connected.
 */

export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  projectType: string;
  scope: string;
  message: string;
}

export async function submitContactForm(values: ContactFormValues): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (process.env.NODE_ENV === 'development') {
    console.info('[contact] form ready for a real backend:', values);
  }
}
