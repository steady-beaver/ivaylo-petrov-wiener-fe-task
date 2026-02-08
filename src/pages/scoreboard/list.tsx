import { useQuery } from "@tanstack/react-query";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Grid from "@mui/material/Grid";
import { leagues, League } from "./model";
import { ESPN_API_BASE_URL } from "../../config";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setSelectedLeague } from "../../store/scoreboardSlice";
import { fetchScoreboard, Game } from "../../services/espnApi";

export const ScoreboardList = () => {
  const dispatch = useAppDispatch();
  const selectedLeague = useAppSelector((state) => state.scoreboard.selectedLeague);

  const {
    data: scoreboardData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["scoreboard", selectedLeague?.slug],
    queryFn: () => {
      if (!selectedLeague) throw new Error("No league selected");
      return fetchScoreboard(selectedLeague.slug);
    },
    enabled: !!selectedLeague,
  });

  const handleLeagueChange = (event: SelectChangeEvent) => {
    const league = leagues.find((l) => l.slug === event.target.value);
    if (league) {
      dispatch(setSelectedLeague(league));
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Scoreboard
      </Typography>

      <FormControl fullWidth sx={{ maxWidth: 400, mb: 3 }}>
        <InputLabel id="league-select-label">Select League</InputLabel>
        <Select
          labelId="league-select-label"
          id="league-select"
          value={selectedLeague?.slug || ""}
          label="Select League"
          onChange={handleLeagueChange}
        >
          {leagues.map((league: League) => (
            <MenuItem key={league.slug} value={league.slug}>
              {league.title}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {selectedLeague && (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            API Endpoint: {ESPN_API_BASE_URL}
            {selectedLeague.slug}/scoreboard?limit=10
          </Typography>

          {isLoading && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <CircularProgress />
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              Error loading games: {(error as Error).message}
            </Alert>
          )}

          {scoreboardData && scoreboardData.events && (
            <>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Latest Games ({scoreboardData.events.length})
              </Typography>
              <Grid container spacing={2}>
                {scoreboardData.events.slice(0, 10).map((game: Game) => (
                  <Grid item xs={12} md={6} key={game.id}>
                    <Card>
                      <CardContent>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {game.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {new Date(game.date).toLocaleString()}
                        </Typography>
                        <Typography
                          variant="caption"
                          color={
                            game.status.type.completed ? "success.main" : "primary.main"
                          }
                        >
                          Status: {game.status.type.name}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </>
          )}

          {scoreboardData && scoreboardData.events?.length === 0 && (
            <Alert severity="info" sx={{ mt: 2 }}>
              No games found for {selectedLeague.title}
            </Alert>
          )}
        </>
      )}
    </Box>
  );
};
