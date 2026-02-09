import { useQuery } from "@tanstack/react-query";
import { useAppSelector } from "../store/hooks";
import { fetchTeams } from "../services";

export const useTeams = () => {
    const selectedLeague = useAppSelector((state) => state.scoreboard.selectedLeague);

    const query = useQuery({
        queryKey: ["teams", selectedLeague?.slug],
        queryFn: async () => {
            if (!selectedLeague?.slug) throw new Error("No league selected");
            return fetchTeams(selectedLeague.slug);
        },
        enabled: !!selectedLeague?.slug,
        staleTime: 60 * 60 * 1000, // 1 hour - teams data is relatively static
        gcTime: 2 * 60 * 60 * 1000, // 2 hours
        refetchOnMount: false,
        refetchOnWindowFocus: false,
    });

    const teams = query.data?.sports?.[0]?.leagues?.[0]?.teams || [];

    return {
        teams,
        isLoading: query.isLoading,
        isFetching: query.isFetching,
        error: query.error,
    };
};
