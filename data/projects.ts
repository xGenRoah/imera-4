import type { ProjectDetail } from '@/types';

/**
 * Case study content. This is the seam described in ARCHITECTURE.md §1 —
 * a future CMS integration replaces this static array with a fetch, and
 * nothing in `FeaturedWork`, the work index, or the case-study route needs
 * to change as a result, since all three consume the `ProjectDetail` /
 * `ProjectSummary` contract from `types/project.ts`, not this file's shape
 * directly.
 *
 * Note on `coverImage`/`gallery`: real photography hasn't been produced
 * yet, so `ProjectCard` and the case-study gallery render an art-directed
 * placeholder treatment (see `ProjectCard.tsx`) keyed off `category`
 * rather than requesting these image paths. The `MediaAsset` entries are
 * populated now so the swap to real assets, once shot, is a data-only
 * change — no component changes required.
 */
export const projects: ProjectDetail[] = [
  {
    slug: 'aurum-atelier',
    title: 'Aurum Atelier',
    client: 'Aurum Atelier',
    category: 'Ecommerce',
    year: 2026,
    excerpt:
      'A full-catalog commerce rebuild for a fine-jewelry house, built around large-format product photography and a checkout that never feels like a form.',
    coverImage: {
      src: '/images/projects/aurum-atelier/cover.jpg',
      alt: 'Aurum Atelier ecommerce homepage on a dark background, showing a full-bleed product photograph',
      width: 2400,
      height: 1500,
    },
    services: ['Web Design', 'Ecommerce Engineering', 'Design System'],
    description:
      'Aurum Atelier needed a commerce platform that could carry the weight of hand-finished jewelry photography without it competing with product decision-making. We rebuilt the storefront on a headless commerce architecture, designed a product-detail template that treats every image as full-bleed editorial, and reduced checkout to three unavoidable steps.',
    challenge:
      'The existing storefront ran on a templated platform that compressed every product photograph to fit a fixed card size, flattening pieces that were meant to be seen up close. Checkout carried nine steps inherited from a generic theme, most of them optional friction rather than necessary information.',
    approach:
      'We started from the photography, not the layout — building a product-detail template around whatever crop each piece needed rather than forcing a uniform frame. Commerce logic moved to a headless backend so the front end could stay entirely presentation-focused, free to treat the catalog as an editorial object rather than a database table.',
    solution:
      'The result is a storefront where scrolling a product page feels closer to leafing through a printed catalog than browsing a database. Checkout collects only what\u2019s required to ship and charge, in three screens, with saved details persisting across sessions for returning clients.',
    gallery: [
      {
        src: '/images/projects/aurum-atelier/gallery-1.jpg',
        alt: 'Aurum Atelier product detail page showing a ring on a dark textured background',
        width: 1800,
        height: 2200,
      },
      {
        src: '/images/projects/aurum-atelier/gallery-2.jpg',
        alt: 'Aurum Atelier collection grid with hover state revealing a second product angle',
        width: 2000,
        height: 1400,
      },
      {
        src: '/images/projects/aurum-atelier/gallery-3.jpg',
        alt: 'Aurum Atelier mobile checkout flow, three steps shown side by side',
        width: 1200,
        height: 2000,
      },
    ],
    results: [
      { label: 'Scope', value: 'Full storefront rebuild, headless commerce migration' },
      { label: 'Platform', value: 'Next.js storefront on a headless commerce backend' },
      { label: 'Timeline', value: 'Design through launch, single continuous engagement' },
    ],
  },
  {
    slug: 'meridian-health',
    title: 'Meridian Health',
    client: 'Meridian Health',
    category: 'Web Application',
    year: 2025,
    excerpt:
      'A patient-facing scheduling and records portal for a multi-clinic healthcare network, designed to feel calm under pressure.',
    coverImage: {
      src: '/images/projects/meridian-health/cover.jpg',
      alt: 'Meridian Health patient portal dashboard on a dark interface, showing upcoming appointments',
      width: 2400,
      height: 1500,
    },
    services: ['Product Design', 'Web Application Engineering', 'Accessibility Audit'],
    description:
      'Meridian Health operates across a dozen clinics with a patient base spanning every age group. We designed and built a portal for scheduling, records, and secure messaging that holds up to WCAG AA scrutiny by default, with a visual language calm enough to use during an anxious moment.',
    challenge:
      'Patients were rebooking appointments by phone because the existing portal\u2019s scheduling flow buried available slots behind a multi-select filter panel that assumed clinical familiarity most patients didn\u2019t have. Screen-reader support was inconsistent across the flow, and color contrast fell short of AA in several core screens.',
    approach:
      'We rebuilt scheduling around a single, linear decision — clinic, then provider, then time — instead of a filter panel, and audited every remaining flow against WCAG 2.2 AA as a hard constraint on the design, not a pass applied afterward. Records and messaging were rebuilt on the same component system so the accessibility work compounds across the whole portal rather than living in one flow.',
    solution:
      'The portal now supports booking, records review, and secure messaging through a single, consistent interface that performs identically for keyboard, screen-reader, and pointer users, across every clinic in the network.',
    gallery: [
      {
        src: '/images/projects/meridian-health/gallery-1.jpg',
        alt: 'Meridian Health appointment booking flow with calendar and time slots',
        width: 2000,
        height: 1400,
      },
      {
        src: '/images/projects/meridian-health/gallery-2.jpg',
        alt: 'Meridian Health secure messaging interface between patient and care team',
        width: 1800,
        height: 1600,
      },
      {
        src: '/images/projects/meridian-health/gallery-3.jpg',
        alt: 'Meridian Health records view showing lab results in a clear tabular layout',
        width: 2000,
        height: 1400,
      },
    ],
    results: [
      { label: 'Scope', value: 'Patient portal spanning scheduling, records, and messaging' },
      { label: 'Standard', value: 'Built to meet WCAG 2.2 AA across every flow' },
      { label: 'Platform', value: 'Web application, responsive from clinic kiosk to mobile' },
    ],
  },
  {
    slug: 'fontaine-os',
    title: 'Fontaine OS',
    client: 'Fontaine',
    category: 'AI Agent',
    year: 2026,
    excerpt:
      'An operations copilot for a logistics SaaS platform — an embedded AI agent that reads live shipment data and drafts the next action.',
    coverImage: {
      src: '/images/projects/fontaine-os/cover.jpg',
      alt: 'Fontaine OS dashboard showing an AI agent panel alongside live logistics data',
      width: 2400,
      height: 1500,
    },
    services: ['AI Agent Design', 'Systems Architecture', 'UI/UX Design'],
    description:
      'Fontaine\u2019s operations teams were drowning in exception handling across thousands of daily shipments. We designed and built an embedded agent that watches the same data operators do, drafts the next action in plain language, and hands off cleanly to a human for anything it isn\u2019t confident about.',
    challenge:
      'Exceptions — a delayed customs clearance, a mismatched manifest — arrived faster than the operations team could triage them manually, and the existing dashboard offered no way to prioritize beyond timestamp order. Any automation risked either over-triggering on ambiguous cases or under-triggering on ones a human would catch instantly.',
    approach:
      'Rather than automate resolution outright, we designed the agent to reason alongside the operator: reading the same shipment data, drafting a recommended action with its reasoning visible, and queuing by estimated impact rather than arrival time. Every consequential action requires human confirmation by default, with that threshold configurable per exception type as trust in the system grows.',
    solution:
      'Operators now open a triaged queue instead of a raw timestamp feed, with a drafted next step already reasoned out for each item. The agent narrows the decision instead of removing it.',
    gallery: [
      {
        src: '/images/projects/fontaine-os/gallery-1.jpg',
        alt: 'Fontaine OS agent panel drafting a resolution for a delayed shipment',
        width: 2000,
        height: 1400,
      },
      {
        src: '/images/projects/fontaine-os/gallery-2.jpg',
        alt: 'Fontaine OS exception queue with agent-suggested priority ordering',
        width: 1800,
        height: 1600,
      },
      {
        src: '/images/projects/fontaine-os/gallery-3.jpg',
        alt: 'Fontaine OS handoff interface showing agent reasoning before a human confirms an action',
        width: 2000,
        height: 1400,
      },
    ],
    results: [
      { label: 'Scope', value: 'Embedded AI agent across the core operations dashboard' },
      { label: 'Approach', value: 'Human-in-the-loop by default on every consequential action' },
      { label: 'Platform', value: 'Web application, integrated into an existing SaaS product' },
    ],
  },
  {
    slug: 'lucent-studio',
    title: 'Lucent Studio',
    client: 'Lucent',
    category: 'Brand & Web',
    year: 2025,
    excerpt:
      'Identity and web presence for an independent architecture practice, built around a single typographic idea and restrained motion.',
    coverImage: {
      src: '/images/projects/lucent-studio/cover.jpg',
      alt: 'Lucent Studio homepage featuring a large architectural photograph and minimal navigation',
      width: 2400,
      height: 1500,
    },
    services: ['Brand Identity', 'Web Design', 'Motion Direction'],
    description:
      'Lucent came to us pre-launch, without an existing visual identity. We developed a mark and type system built around the practice\u2019s own material language \u2014 concrete, glass, restraint \u2014 and carried that directly into a website where every scroll-triggered reveal mirrors how their buildings unfold in person.',
    challenge:
      'Lucent had a body of unbuilt and recently completed work but no name recognition and no visual identity to launch alongside it — the practice needed to establish a point of view in a single move, not iterate toward one.',
    approach:
      'We treated the identity and the website as one deliverable from the start rather than sequencing them. The mark and type system were developed directly from the practice\u2019s material palette, and every interaction pattern on the site — pacing, reveal timing, negative space — was chosen to echo how their buildings are actually experienced in person.',
    solution:
      'Lucent launched with a cohesive identity and website in the same week, giving the practice a point of view from its first public day rather than one assembled retroactively.',
    gallery: [
      {
        src: '/images/projects/lucent-studio/gallery-1.jpg',
        alt: 'Lucent Studio brand mark on a concrete-textured background',
        width: 2000,
        height: 1400,
      },
      {
        src: '/images/projects/lucent-studio/gallery-2.jpg',
        alt: 'Lucent Studio project page with a full-bleed architectural photograph',
        width: 1800,
        height: 2200,
      },
      {
        src: '/images/projects/lucent-studio/gallery-3.jpg',
        alt: 'Lucent Studio about page with large editorial typography',
        width: 2000,
        height: 1400,
      },
    ],
    results: [
      { label: 'Scope', value: 'Brand identity and website, launched together' },
      { label: 'Deliverables', value: 'Mark, type system, and a fully custom web build' },
      { label: 'Platform', value: 'Marketing website with a project archive' },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProject(slug: string): ProjectDetail {
  const index = projects.findIndex((project) => project.slug === slug);
  const nextIndex = index === -1 || index === projects.length - 1 ? 0 : index + 1;
  return projects[nextIndex]!;
}
