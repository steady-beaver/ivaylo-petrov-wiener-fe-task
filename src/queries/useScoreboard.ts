import { useState, useCallback, useEffect } from "react";
import {
  useQueries,
  useQueryClient,
  QueryClient,
  Query,
} from "@tanstack/react-query";
import { useAppSelector } from "../store/hooks";
import { fetchScoreboard } from "../services";
import { getMonthRanges } from "../utils";
import type { ScoreboardResponse } from "../types";

const getCachedMonthsForLeague = (
  queryClient: QueryClient,
  leagueSlug: string | undefined,
) => {
  if (!leagueSlug) return { pastMonths: 1, futureMonths: 0 };

  const cache = queryClient.getQueryCache();
  const queries = cache.findAll({
    queryKey: ["scoreboard", leagueSlug],
    predicate: (query: Query) => query.state.status === "success",
  });

  if (queries.length === 0) {
    return { pastMonths: 1, futureMonths: 0 };
  }

  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;

  let hasCurrent = false;
  let maxPast = 0;
  let maxFuture = 0;

  queries.forEach((query: Query) => {
    const key = query.queryKey;
    if (key.length >= 3 && key[0] === "scoreboard" && key[1] === leagueSlug) {
      const monthKey = key[2] as string;

      if (monthKey === currentMonth) {
        hasCurrent = true;
      } else if (monthKey < currentMonth) {
        maxPast++;
      } else if (monthKey > currentMonth) {
        maxFuture++;
      }
    }
  });

  return {
    pastMonths: hasCurrent ? maxPast + 1 : maxPast,
    futureMonths: maxFuture,
  };
};

export const useScoreboard = () => {
  const selectedLeague = useAppSelector(
    (state) => state.scoreboard.selectedLeague,
  );
  const queryClient = useQueryClient();

  const [periodState, setPeriodState] = useState({
    leagueSlug: selectedLeague?.slug,
    cacheChecked: false,
    pastMonths: 1,
    futureMonths: 0,
  });

  useEffect(() => {
    const cached = getCachedMonthsForLeague(queryClient, selectedLeague?.slug);

    setPeriodState({
      leagueSlug: selectedLeague?.slug,
      cacheChecked: true,
      pastMonths: cached.pastMonths,
      futureMonths: cached.futureMonths,
    });
  }, [selectedLeague?.slug, queryClient]);

  const monthRanges =
    periodState.cacheChecked && periodState.leagueSlug === selectedLeague?.slug
      ? getMonthRanges(periodState.pastMonths, periodState.futureMonths)
      : [];

  const queries = useQueries({
    queries: monthRanges.map((range) => {
      const monthKey = `${range.start.substring(0, 4)}-${range.start.substring(4, 6)}`;

      return {
        queryKey: ["scoreboard", selectedLeague?.slug, monthKey],
        queryFn: async () => {
          if (!selectedLeague?.slug) throw new Error("No league selected");
          return fetchScoreboard(selectedLeague.slug, range.start, range.end);
        },
        enabled:
          !!selectedLeague?.slug &&
          periodState.cacheChecked &&
          periodState.leagueSlug === selectedLeague?.slug,
        staleTime: 10 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
      };
    }),
  });

  const allGames =
    periodState.cacheChecked && periodState.leagueSlug === selectedLeague?.slug
      ? monthRanges
          .flatMap((range) => {
            const monthKey = `${range.start.substring(0, 4)}-${range.start.substring(4, 6)}`;
            const cached = queryClient.getQueryData<ScoreboardResponse>([
              "scoreboard",
              selectedLeague?.slug,
              monthKey,
            ]);
            return cached?.events || [];
          })
          .sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
          )
      : [];

  const league =
    queries.find((q) => q.isSuccess && q.data?.leagues?.[0])?.data
      ?.leagues?.[0] || null;

  const isLoading =
    !periodState.cacheChecked ||
    periodState.leagueSlug !== selectedLeague?.slug ||
    queries.some((q) => q.isLoading);
  const isFetching = queries.some((q) => q.isFetching);
  const error = queries.find((q) => q.error)?.error;

  const loadPreviousMonth = useCallback(() => {
    setPeriodState((prev) => ({ ...prev, pastMonths: prev.pastMonths + 1 }));
  }, []);

  const loadNextMonth = useCallback(() => {
    setPeriodState((prev) => ({
      ...prev,
      futureMonths: prev.futureMonths + 1,
    }));
  }, []);

  return {
    allGames,
    league,
    isLoading,
    isFetching,
    error,
    period: {
      pastMonths: periodState.pastMonths,
      futureMonths: periodState.futureMonths,
    },
    loadPreviousMonth,
    loadNextMonth,
  };
};
