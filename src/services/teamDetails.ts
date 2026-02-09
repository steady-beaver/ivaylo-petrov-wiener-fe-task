import { ESPN_API_BASE_URL } from "../config";
import type { TeamDetailsResponse } from "../types";

export const fetchTeamDetails = async (
    leagueSlug: string,
    teamId: string
): Promise<TeamDetailsResponse> => {
    const url = `${ESPN_API_BASE_URL}${leagueSlug}/teams/${teamId}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Failed to fetch team details: ${response.statusText}`);
    }

    return response.json();
};
