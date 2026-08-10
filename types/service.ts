/**
 * `icon` is stored as a string key (a lucide-react export name) rather
 * than a component reference, for the same reason `data/projects.ts`
 * stores plain strings — this type describes what a future CMS could
 * actually return as JSON. The string-to-component resolution lives in
 * `components/sections/Services.tsx`'s icon map, which is presentation,
 * not data.
 */
export interface ServiceSummary {
  slug: string;
  title: string;
  description: string;
  capabilities: string[];
  icon: string;
}
