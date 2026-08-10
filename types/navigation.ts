/** Shape of a single primary navigation entry. */
export interface NavLink {
  label: string;
  href: string;
  /** Optional short descriptor shown in expanded/mega-menu nav states. */
  description?: string;
  /** External links get target="_blank" + rel="noopener noreferrer" automatically. */
  external?: boolean;
}

export interface NavGroup {
  label: string;
  links: NavLink[];
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}
