import { Box, Typography, Divider, Paper } from "@mui/material";
import { useSearchParams } from "react-router";
import type { NextEvent } from "../../../types";
import { getNextGamePaperStyles, opponentNameStyles } from "../TeamDetails.styles";

interface TeamDetailsNextGameProps {
    nextEvent?: NextEvent[];
    teamId: string;
    teamColor?: string;
}

export const TeamDetailsNextGame = ({
    nextEvent,
    teamId,
    teamColor,
}: TeamDetailsNextGameProps) => {
    const [, setSearchParams] = useSearchParams();

    const handleOpponentClick = (opponentId: string) => {
        setSearchParams({ teamId: opponentId });
    };
    if (!nextEvent || nextEvent.length === 0) return null;

    return (
        <>
            <Divider sx={{ my: 2 }} />
            <Box>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                    Next Game
                </Typography>
                {nextEvent.map((event) => {
                    const competition = event.competitions?.[0];
                    const opponent = competition?.competitors?.find(
                        (c) => c.team.id !== teamId
                    );
                    const isHome = competition?.competitors?.find(
                        (c) => c.team.id === teamId
                    )?.homeAway === "home";

                    return (
                        <Paper
                            key={event.id}
                            variant="outlined"
                            sx={getNextGamePaperStyles(teamColor)}
                        >
                            <Typography variant="body1" gutterBottom fontWeight={600}>
                                {isHome ? "vs" : "@"}{" "}
                                <Box
                                    component="span"
                                    onClick={() => opponent?.team.id && handleOpponentClick(opponent.team.id)}
                                    sx={opponentNameStyles}
                                >
                                    {opponent?.team.displayName}
                                </Box>
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {new Date(event.date).toLocaleDateString("en-US", {
                                    weekday: "long",
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                    hour: "numeric",
                                    minute: "2-digit",
                                })}
                            </Typography>
                            {competition?.venue && (
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mt: 0.5 }}
                                >
                                    {competition.venue.fullName}
                                </Typography>
                            )}
                        </Paper>
                    );
                })}
            </Box>
        </>
    );
};
