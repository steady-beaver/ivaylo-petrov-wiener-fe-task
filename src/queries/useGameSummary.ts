import { useScoreboard } from "./useScoreboard";
import type { Game } from "../types/game.type";

export const useGameSummary = (gameId: string): {
    gameSummary: Game | undefined;
    isLoading: boolean;
    error: Error | null;
    isFetching: boolean;
} => {
    const {
        allGames,
        isLoading,
        error,
        isFetching,
    } = useScoreboard()

    const gameSummary = allGames?.find(game => game.id === gameId);

    return {
        gameSummary,
        isLoading,
        error: error as Error | null,
        isFetching,
    }
};
