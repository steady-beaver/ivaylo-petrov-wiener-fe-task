import { Box, CircularProgress, Typography, Divider } from "@mui/material";
import { useSearchParams } from "react-router";
import { useGameSummary } from "../queries";
import type { Competitor } from "../types";
import { LiveGameDetails, FormattedDateTime, GameLeaders } from "./index";


export const GameDetails = ({ gameId }: { gameId: string }) => {
    const { gameSummary, isLoading } = useGameSummary(gameId);
    const [, setSearchParams] = useSearchParams();

    const competition = gameSummary?.competitions?.[0];
    const homeTeam = competition?.competitors?.find((c: Competitor) => c.homeAway === "home");
    const awayTeam = competition?.competitors?.find((c: Competitor) => c.homeAway === "away");
    const venue = competition?.venue;
    const isScheduled = gameSummary?.status?.type?.name === "STATUS_SCHEDULED";
    const isLive = gameSummary?.status?.type?.name === "STATUS_IN_PROGRESS";

    const handleTeamClick = (teamId: string) => {
        setSearchParams({ teamId });
    };

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
                <CircularProgress />
            </Box>
        );
    }

    if (!gameSummary) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
                <Typography>Game not found</Typography>
            </Box>
        );
    }

    return (
        <>
            <Typography id="game-modal-title" variant="h5" component="h2" gutterBottom>
                {gameSummary.name}
            </Typography>

            <Divider sx={{ my: 2 }} />

            {/* Score Display */}
            <Box display="flex" alignItems="center" justifyContent="center" gap={3} sx={{ my: 2 }}>
                {/* Away Team */}
                <Box
                    display="flex"
                    alignItems="center"
                    gap={1}
                    onClick={() => awayTeam?.id && handleTeamClick(awayTeam.id)}
                    sx={{
                        cursor: 'pointer',
                        '&:hover': { opacity: 0.7 },
                        transition: 'opacity 0.2s'
                    }}
                >
                    {(awayTeam?.team?.logos?.[0]?.href || awayTeam?.team?.logo) && (
                        <img
                            src={awayTeam.team.logos?.[0]?.href || awayTeam.team.logo}
                            alt={awayTeam?.team?.displayName}
                            style={{ width: 40, height: 40 }}
                        />
                    )}
                    <Typography variant="h6" fontWeight="bold">
                        {awayTeam?.team?.abbreviation}
                    </Typography>
                </Box>

                {/* Score */}
                {isScheduled ? (
                    <Typography variant="h5" fontWeight="bold" color="text.secondary">
                        vs
                    </Typography>
                ) : (
                    <Typography variant="h4" fontWeight="bold">
                        {awayTeam?.score} - {homeTeam?.score}
                    </Typography>
                )}

                {/* Home Team */}
                <Box
                    display="flex"
                    alignItems="center"
                    gap={1}
                    onClick={() => homeTeam?.id && handleTeamClick(homeTeam.id)}
                    sx={{
                        cursor: 'pointer',
                        '&:hover': { opacity: 0.7 },
                        transition: 'opacity 0.2s'
                    }}
                >
                    <Typography variant="h6" fontWeight="bold">
                        {homeTeam?.team?.abbreviation}
                    </Typography>
                    {(homeTeam?.team?.logos?.[0]?.href || homeTeam?.team?.logo) && (
                        <img
                            src={homeTeam.team.logos?.[0]?.href || homeTeam.team.logo}
                            alt={homeTeam?.team?.displayName}
                            style={{ width: 40, height: 40 }}
                        />
                    )}
                </Box>
            </Box>

            {/* Live Game Details */}
            {isLive && (
                <>
                    <Divider sx={{ my: 2 }} />
                    <LiveGameDetails
                        awayTeam={awayTeam}
                        homeTeam={homeTeam}
                        statusDetail={competition?.status?.type?.detail}
                    />
                </>
            )}

            {/* Game Leaders for Finished Games */}
            {!isScheduled && !isLive && (
                <GameLeaders awayTeam={awayTeam} homeTeam={homeTeam} />
            )}

            <Divider sx={{ my: 2 }} />

            {/* Game Info */}
            <Box>
                {gameSummary.season && (
                    <Typography variant="body2" color="text.secondary">
                        <strong>Season:</strong> {gameSummary.season.year} {gameSummary.season.slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </Typography>
                )}
                {venue && (
                    <>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                            <strong>Venue:</strong> {venue.fullName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                            <strong>City:</strong> {venue.address.city}, {venue.address.state}
                        </Typography>
                    </>
                )}
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    <strong>Time:</strong>{" "}
                    <FormattedDateTime date={gameSummary.date} sx={{ display: 'inline' }} />
                </Typography>
            </Box>
        </>
    );
};
