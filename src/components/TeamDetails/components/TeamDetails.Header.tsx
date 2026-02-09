import { Box, Typography } from "@mui/material";
import type { Team, TeamDetailsResponse } from "../../../types";
import {
    getHeaderBoxStyles,
    logoStyles,
    headerContentBoxStyles,
    headerInfoBoxStyles,
    teamNameStyles,
    abbreviationStyles,
    standingSummaryStyles,
} from "../TeamDetails.styles";

interface TeamDetailsHeaderProps {
    team: Team;
    detailedTeam?: TeamDetailsResponse["team"];
    teamColor?: string;
    teamAltColor?: string;
}

export const TeamDetailsHeader = ({
    team,
    detailedTeam,
    teamColor,
    teamAltColor,
}: TeamDetailsHeaderProps) => {
    return (
        <Box sx={getHeaderBoxStyles(teamColor)}>
            {team.logos?.[0]?.href && (
                <Box
                    component="img"
                    src={team.logos[0].href}
                    alt={team.displayName}
                    sx={logoStyles}
                />
            )}
            <Box sx={headerContentBoxStyles}>
                <Typography
                    id="team-modal-title"
                    variant="h4"
                    component="h2"
                    fontWeight="bold"
                    sx={teamNameStyles(teamColor)}
                >
                    {team.displayName}
                </Typography>
                <Box sx={headerInfoBoxStyles}>
                    <Typography
                        variant="h5"
                        fontWeight="bold"
                        sx={abbreviationStyles(teamAltColor)}
                    >
                        {team.abbreviation}
                    </Typography>
                    {detailedTeam?.standingSummary && (
                        <Typography
                            variant="h6"
                            sx={standingSummaryStyles(teamAltColor)}
                        >
                            "{detailedTeam.standingSummary}"
                        </Typography>
                    )}
                </Box>
            </Box>
        </Box>
    );
};
