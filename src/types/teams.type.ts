import type { Team } from "./team.type";

export interface TeamItem {
  team: Team & {
    id: string;
    uid: string;
    slug: string;
    location: string;
    name: string;
    nickname?: string;
    abbreviation: string;
    displayName: string;
    shortDisplayName: string;
    color?: string;
    alternateColor?: string;
    isActive: boolean;
    logos: Array<{
      href: string;
      alt?: string;
      rel?: string[];
      width?: number;
      height?: number;
    }>;
  };
}

export interface TeamsResponse {
  sports: Array<{
    id: string;
    uid: string;
    name: string;
    slug: string;
    leagues: Array<{
      id: string;
      uid: string;
      name: string;
      abbreviation: string;
      shortName: string;
      slug: string;
      teams: TeamItem[];
    }>;
  }>;
}
