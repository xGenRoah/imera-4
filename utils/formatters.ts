/**
 * Pure, dependency-free formatting helpers. Distinguished from `lib/`:
 * everything in `utils/` takes plain data in and returns plain data out —
 * no Next.js, no React, no third-party SDK. If a helper needs to import
 * anything beyond the JS/TS standard library, it belongs in `lib/` instead.
 */

export function formatYear(date: Date | string): string {
  return new Date(date).getFullYear().toString();
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function truncate(value: string, maxLength: number): string {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength).trimEnd()}…`;
}
