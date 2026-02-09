import { useQuery } from "@tanstack/react-query";
import { useAppSelector } from "../store/hooks";
import { fetchTeamDetails } from "../services";
import type { TeamDetailsResponse } from "../types";

export const useTeamDetails = (teamId: string | null) => {
    const selectedLeague = useAppSelector((state) => state.scoreboard.selectedLeague);

    const query = useQuery<TeamDetailsResponse>({
        queryKey: ["teamDetails", selectedLeague?.slug, teamId],
        queryFn: async () => {
            if (!selectedLeague?.slug) throw new Error("No league selected");
            if (!teamId) throw new Error("No team ID provided");
            return fetchTeamDetails(selectedLeague.slug, teamId);
        },
        enabled: !!selectedLeague?.slug && !!teamId,
        staleTime: 30 * 60 * 1000, // 30 minutes
        gcTime: 60 * 60 * 1000, // 1 hour
        refetchOnMount: false,
        refetchOnWindowFocus: false,
    });

    return {
        teamDetails: query.data,
        isLoading: query.isLoading,
        isFetching: query.isFetching,
        error: query.error,
    };
};
