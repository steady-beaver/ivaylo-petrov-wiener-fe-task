import { Typography, FormControl, InputLabel, Select, MenuItem, Container } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import { useNavigate } from "react-router";
import { leagues, League as LeagueType } from "../scoreboard/Scoreboard.model";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setSelectedLeague } from "../../store/scoreboardSlice";
import { useScoreboard } from "../../queries";
import { LeagueCard, LeagueCardSkeleton } from "../../components/LeagueCard";

const League = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const selectedLeague = useAppSelector((state) => state.scoreboard.selectedLeague);
    const { league, isLoading } = useScoreboard();


    const handleLeagueChange = (event: SelectChangeEvent) => {
        const league = leagues.find((l) => l.slug === event.target.value);
        if (league) {
            dispatch(setSelectedLeague(league));
        }
    };

    const handleCardClick = () => {
        navigate("/scoreboard");
    };

    return (
        <Container maxWidth="xl" sx={{ py: 3 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                League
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
                    {leagues.map((league: LeagueType) => (
                        <MenuItem key={league.slug} value={league.slug}>
                            {league.title}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            {isLoading && selectedLeague && <LeagueCardSkeleton />}

            {!isLoading && league && <LeagueCard league={league} onClick={handleCardClick} />}

            {!isLoading && !league && selectedLeague && (
                <Typography color="text.secondary" sx={{ mt: 2 }}>
                    No league details available
                </Typography>
            )}

            {!selectedLeague && (
                <Typography color="text.secondary" sx={{ mt: 2 }}>
                    Please select a league to view details
                </Typography>
            )}
        </Container>
    );
};

export default League;
