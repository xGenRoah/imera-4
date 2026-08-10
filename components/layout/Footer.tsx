import type { Route } from 'next';
import Link from 'next/link';
import { Container } from './Container';
import { Section } from './Section';
import { LocalTime } from './LocalTime';
import { BackToTop } from './BackToTop';
import { Divider } from '@/components/ui/Divider';
import { footerColumns } from '@/data/navigation';
import { siteConfig } from '@/config/site';
import { routes } from '@/constants/routes';

/**
 * Site footer. Structural only — column content comes from
 * `data/navigation.ts`, so editing footer links never touches this file.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/10">
      <Section spacing="md" as="div">
        <Container width="wide">
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] lg:gap-10">
            <div className="col-span-2 lg:col-span-1">
              <Link href={routes.home} className="font-display text-h5 text-text-primary">
                {siteConfig.name}
              </Link>
              <p className="mt-4 max-w-xs text-body-sm text-text-secondary">{siteConfig.tagline}</p>
            </div>

            {footerColumns.map((column) => (
              <div key={column.heading}>
                <h3 className="text-caption uppercase tracking-[0.12em] text-text-muted">{column.heading}</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href as Route}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="text-body-sm text-text-secondary transition-colors duration-fast ease-standard hover:text-text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Divider className="my-12" />

          <div className="flex flex-col-reverse gap-6 text-caption text-text-muted md:flex-row md:items-center md:justify-between">
            <p>
              © {year} {siteConfig.legalName}. All rights reserved.
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
              <LocalTime />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-text-secondary">
                {siteConfig.contact.email}
              </a>
              <BackToTop />
            </div>
          </div>
        </Container>
      </Section>
    </footer>
  );
}
