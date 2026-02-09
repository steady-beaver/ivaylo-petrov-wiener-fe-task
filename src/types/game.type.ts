import type { Competition } from "./competition.type";

export interface GameStatus {
  type: {
    name: string;
    state: string;
    completed: boolean;
  };
}

export interface Season {
  year: number;
  type: number;
  slug: string;
}

export interface Game {
  id: string;
  date: string;
  name: string;
  shortName: string;
  season?: Season;
  competitions: Competition[];
  status: GameStatus;
}
