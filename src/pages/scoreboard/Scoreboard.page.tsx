import {
  Typography,
  Box,
  CircularProgress,
  Alert,
  Button,
  Container,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useSearchParams } from "react-router";
import { useAppSelector } from "../../store/hooks";
import { useScoreboard, useTeams } from "../../queries";
import { getMonthRanges } from "../../utils";
import { GameCard } from "../../components";
import { TeamDetails } from "../../components/TeamDetails/TeamDetails";
import type { Game } from "../../types";

const Scoreboard = () => {
  const selectedLeague = useAppSelector(
    (state) => state.scoreboard.selectedLeague,
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const teamIdFromUrl = searchParams.get("teamId");

  const { teams } = useTeams();
  const selectedTeam = teams.find((t) => t.team.id === teamIdFromUrl);

  const {
    allGames,
    isLoading,
    error,
    isFetching,
    period,
    loadPreviousMonth,
    loadNextMonth,
  } = useScoreboard();

  const monthRanges = getMonthRanges(period.pastMonths, period.futureMonths);

  const totalGames = allGames.length;
  const showContent = !isLoading || allGames.length > 0;
  const showLoadingIndicator = isFetching && allGames.length === 0;

  const handleCloseTeamModal = () => {
    setSearchParams({});
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Scoreboard
      </Typography>

      {selectedLeague && (
        <>
          {showLoadingIndicator && (
            <Box
              sx={{ display: "flex", justifyContent: "center", mt: 2, mb: 2 }}
            >
              <CircularProgress size={24} />
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              Error loading games: {(error as Error).message}
            </Alert>
          )}

          {showContent && (
            <>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Typography variant="h6">Games Found: {totalGames}</Typography>
                {monthRanges.length > 0 && (
                  <Typography>
                    {monthRanges[0].label}
                    {monthRanges.length > 1 &&
                      ` - ${monthRanges[monthRanges.length - 1].label}`}
                  </Typography>
                )}
              </Box>

              {allGames.length > 0 && (
                <Grid container spacing={2}>
                  {allGames.map((game: Game) => (
                    <Grid size={{ xs: 12, md: 6 }} key={game.id}>
                      <GameCard game={game} />
                    </Grid>
                  ))}
                </Grid>
              )}

              {allGames.length === 0 && !isFetching && (
                <Alert severity="info" sx={{ mt: 2, mb: 3 }}>
                  No games found for {selectedLeague.title} in the selected
                  months
                </Alert>
              )}

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 2,
                  mt: 3,
                }}
              >
                <Button
                  variant="outlined"
                  onClick={loadPreviousMonth}
                  disabled={isFetching}
                  startIcon={isFetching ? <CircularProgress size={20} /> : null}
                >
                  {isFetching ? "Loading..." : "Load Previous Month"}
                </Button>
                <Button
                  variant="outlined"
                  onClick={loadNextMonth}
                  disabled={isFetching}
                  startIcon={isFetching ? <CircularProgress size={20} /> : null}
                >
                  {isFetching ? "Loading..." : "Load Next Month"}
                </Button>
              </Box>
            </>
          )}
        </>
      )}

      <TeamDetails
        teamItem={selectedTeam}
        open={!!teamIdFromUrl}
        onClose={handleCloseTeamModal}
      />
    </Container>
  );
};

export default Scoreboard;
