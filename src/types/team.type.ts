export interface Team {
  id: string;
  displayName: string;
  abbreviation: string;
  logo: string;
  logos?: Array<{
    href: string;
    width?: number;
    height?: number;
    alt?: string;
    rel?: string[];
  }>;
  color?: string;
}
