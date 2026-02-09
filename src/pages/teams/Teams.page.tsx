import { Box, Typography, Alert, Container } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useSearchParams } from "react-router";
import { useTeams } from "../../queries";
import { TeamCard } from "../../components/TeamCard";
import { TeamDetails } from "../../components/TeamDetails/TeamDetails";
import { useAppSelector } from "../../store/hooks";
import { TeamsSkeleton } from "./Teams.skeleton";
import type { TeamItem } from "../../types";

const Teams = () => {
    const selectedLeague = useAppSelector((state) => state.scoreboard.selectedLeague);
    const { teams, isLoading, error } = useTeams();
    const [searchParams, setSearchParams] = useSearchParams();
    const teamIdFromUrl = searchParams.get('teamId');

    const selectedTeam = teams.find((t) => t.team.id === teamIdFromUrl);

    const handleTeamClick = (teamId: string) => {
        setSearchParams({ teamId });
    };

    const handleCloseModal = () => {
        setSearchParams({});
    };

    if (isLoading) {
        return <TeamsSkeleton />;
    }

    if (error) {
        return (
            <Box sx={{ p: 3 }}>
                <Alert severity="error">
                    Error loading teams: {(error as Error).message}
                </Alert>
            </Box>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 3 }}>
            {selectedLeague && (
                <>
                    <Typography variant="h4" sx={{ mb: 3 }}>
                        Teams {selectedLeague.title}
                    </Typography>

                    {teams.length === 0 ? (
                        <Alert severity="info">No teams found</Alert>
                    ) : (
                        <Grid container spacing={2}>
                            {teams.map((teamItem: TeamItem) => (
                                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={teamItem.team.id}>
                                    <TeamCard teamItem={teamItem} onClick={handleTeamClick} />
                                </Grid>
                            ))}
                        </Grid>
                    )}
                </>
            )}

            {/* Team Details Modal */}
            <TeamDetails
                teamItem={selectedTeam}
                open={!!teamIdFromUrl}
                onClose={handleCloseModal}
            />
        </Container>
    );
};

export default Teams;
