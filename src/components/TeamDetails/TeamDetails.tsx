import { Box, Modal } from "@mui/material";
import { useState } from "react";
import type { TeamItem } from "../../types";
import { useTeamDetails } from "../../queries";
import { TeamDetailsSkeleton } from "./TeamDetails.skeleton";
import { modalBoxStyles } from "./TeamDetails.styles.js";
import {
    TeamDetailsHeader,
    TeamDetailsStats,
    TeamDetailsVenue,
    TeamDetailsQuickLinks,
    TeamDetailsNextGame,
} from "./components";

export interface TeamDetailsProps {
    teamItem: TeamItem | undefined;
    open: boolean;
    onClose: () => void;
}

export const TeamDetails = ({ teamItem, open, onClose }: TeamDetailsProps) => {
    const { teamDetails, isFetching } = useTeamDetails(
        open && teamItem?.team.id ? teamItem.team.id : null
    );
    const [tabValue, setTabValue] = useState(0);

    if (!teamItem) return null;

    const { team } = teamItem;
    const detailedTeam = teamDetails?.team;

    // Use color from team immediately, fallback to detailed data
    const teamColor = team.color || detailedTeam?.color;
    const teamAltColor = team.alternateColor || detailedTeam?.alternateColor;

    return (
        <Modal open={open} onClose={onClose} aria-labelledby="team-modal-title">
            <Box sx={modalBoxStyles}>
                <TeamDetailsHeader
                    team={team}
                    detailedTeam={detailedTeam}
                    teamColor={teamColor}
                    teamAltColor={teamAltColor}
                />

                {isFetching ? (
                    <TeamDetailsSkeleton />
                ) : (
                    <>
                        <TeamDetailsStats
                            detailedTeam={detailedTeam}
                            teamColor={teamColor}
                            tabValue={tabValue}
                            onTabChange={setTabValue}
                        />
                        <TeamDetailsVenue venue={detailedTeam?.venue} />
                        <TeamDetailsQuickLinks
                            links={detailedTeam?.links}
                            teamColor={teamColor}
                        />
                        <TeamDetailsNextGame
                            nextEvent={detailedTeam?.nextEvent}
                            teamId={team.id}
                            teamColor={teamColor}
                        />
                    </>
                )}
            </Box>
        </Modal>
    );
};
