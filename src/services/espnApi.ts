import { ESPN_API_BASE_URL } from "../config";

export interface Game {
    id: string;
    date: string;
    name: string;
    shortName: string;
    competitions: Competition[];
    status: {
        type: {
            name: string;
            state: string;
            completed: boolean;
        };
    };
}

export interface Competition {
    id: string;
    competitors: Competitor[];
    status: {
        type: {
            name: string;
        };
    };
}

export interface Competitor {
    id: string;
    team: {
        id: string;
        displayName: string;
        abbreviation: string;
        logo: string;
    };
    score: string;
    homeAway: "home" | "away";
}

export interface ScoreboardResponse {
    events: Game[];
    leagues: Array<{
        name: string;
        abbreviation: string;
    }>;
}

export const fetchScoreboard = async (
    leagueSlug: string
): Promise<ScoreboardResponse> => {
    const url = `${ESPN_API_BASE_URL}${leagueSlug}/scoreboard?limit=10`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to fetch scoreboard: ${response.statusText}`);
    }

    return response.json();
};
