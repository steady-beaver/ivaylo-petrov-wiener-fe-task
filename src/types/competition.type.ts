import type { Team } from "./team.type";

export interface Leader {
  name: string;
  displayName: string;
  shortDisplayName: string;
  abbreviation: string;
  leaders: Array<{
    displayValue: string;
    value: number;
    athlete: {
      id: string;
      fullName: string;
      displayName: string;
      shortName: string;
      headshot?: string;
      jersey?: string;
      position?: {
        abbreviation: string;
      };
    };
  }>;
}

export interface Record {
  name: string;
  abbreviation?: string;
  type: string;
  summary: string;
}

export interface Competitor {
  id: string;
  team: Team;
  score: string;
  homeAway: "home" | "away";
  records?: Record[];
  leaders?: Leader[];
}

export interface Venue {
  id: string;
  fullName: string;
  address: {
    city: string;
    state: string;
  };
  indoor?: boolean;
  capacity?: number;
  grass?: boolean;
  images?: Array<{
    href: string;
    width?: number;
    height?: number;
    alt?: string;
    rel?: string[];
  }>;
}

export interface Competition {
  id: string;
  competitors: Competitor[];
  venue?: Venue;
  status: {
    type: {
      name: string;
      detail?: string;
      shortDetail?: string;
    };
  };
}
