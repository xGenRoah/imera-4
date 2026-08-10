/**
 * Case study / portfolio project shape. Defined now so the dynamic route
 * (`app/(routes)/projects/[slug]`) and any future CMS integration share one
 * contract — the section components built later consume this type, they
 * don't invent their own.
 */
export interface ProjectSummary {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: number;
  coverImage: MediaAsset;
  excerpt: string;
}

export interface ProjectDetail extends ProjectSummary {
  services: string[];
  description: string;
  gallery: MediaAsset[];
  /** Optional external link to the live project. */
  liveUrl?: string;
  results?: ProjectResult[];
  /**
   * Optional narrative breakdown for the full case-study template. Kept
   * optional (rather than required) so `ProjectDetail` still describes the
   * minimum viable case study — a project can ship with just
   * `description` and grow into the fuller narrative later without a type
   * change.
   */
  challenge?: string;
  approach?: string;
  solution?: string;
}

export interface ProjectResult {
  label: string;
  value: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataUrl?: string;
}
