import { ESPN_API_BASE_URL } from "../config";
import type { ScoreboardResponse } from "../types";

export const fetchScoreboard = async (
    leagueSlug: string,
    startDate: string,
    endDate: string
): Promise<ScoreboardResponse> => {
    const url = `${ESPN_API_BASE_URL}${leagueSlug}/scoreboard?dates=${startDate}-${endDate}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to fetch scoreboard: ${response.statusText}`);
    }

    return response.json();
};