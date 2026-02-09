import { Box, Typography, Chip } from "@mui/material";
import type { Competitor } from "../types";
import { GameLeaders } from "./GameLeaders";

interface LiveGameDetailsProps {
    awayTeam?: Competitor;
    homeTeam?: Competitor;
    statusDetail?: string;
}

export const LiveGameDetails = ({ awayTeam, homeTeam, statusDetail }: LiveGameDetailsProps) => {
    return (
        <Box
            sx={{
                border: 1,
                borderColor: "grey.400",
                borderRadius: 2,
                p: 2,
                bgcolor: "grey.50",
                position: "relative"
            }}
        >
            {/* Live Badge */}
            <Box display="flex" alignItems="center" gap={1} sx={{ mb: 2 }}>
                <Chip
                    label="LIVE"
                    color="warning"
                    size="small"
                    sx={{ fontWeight: "bold" }}
                />
                <Typography variant="body2" fontWeight="medium">
                    {statusDetail}
                </Typography>
            </Box>

            {/* Game Leaders */}
            <GameLeaders awayTeam={awayTeam} homeTeam={homeTeam} />
        </Box>
    );
};
