import { ESPN_API_BASE_URL } from "../config";
import type { TeamsResponse } from "../types";

export const fetchTeams = async (leagueSlug: string): Promise<TeamsResponse> => {
    const url = `${ESPN_API_BASE_URL}${leagueSlug}/teams`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to fetch teams: ${response.statusText}`);
    }

    return response.json();
};
