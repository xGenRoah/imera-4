import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { routes } from '@/constants/routes';
import type { ProjectSummary } from '@/types';

interface NextProjectProps {
  project: ProjectSummary;
}

/** Full-width "next case study" navigation, closing out a case-study page. */
export function NextProject({ project }: NextProjectProps) {
  return (
    <Link
      href={routes.project(project.slug)}
      className="group flex flex-col gap-4 border-t border-border/10 py-16 transition-colors duration-base ease-standard hover:border-border-strong/20 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <span className="text-caption uppercase tracking-[0.16em] text-text-muted">Next Project</span>
        <h3 className="mt-3 font-display text-h2 text-text-primary transition-colors duration-fast ease-standard group-hover:text-gold">
          {project.title}
        </h3>
      </div>
      <ArrowUpRight
        size={40}
        strokeWidth={1.25}
        className="shrink-0 text-text-muted transition-all duration-base ease-standard group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:text-gold"
      />
    </Link>
  );
}
