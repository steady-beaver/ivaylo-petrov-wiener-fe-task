export interface League {
  name: string;
  abbreviation: string;
  logos?: Array<{
    href: string;
    rel: string[];
  }>;
  season?: {
    startDate: string;
    endDate: string;
  };
}
