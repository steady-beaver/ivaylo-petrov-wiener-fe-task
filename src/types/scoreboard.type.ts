import type { Game } from "./game";
import type { League } from "./league";

export interface ScoreboardResponse {
    events: Game[];
    leagues: League[];
}
