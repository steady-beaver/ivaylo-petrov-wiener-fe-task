import { Box, Typography, Divider, Link } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import type { TeamDetailsResponse } from "../../../types";
import {
    getLinkStyles,
    quickLinksContainerStyles,
    quickLinkTextStyles,
    quickLinkIconStyles,
} from "../TeamDetails.styles";

interface TeamDetailsQuickLinksProps {
    links?: TeamDetailsResponse["team"]["links"];
    teamColor?: string;
}

export const TeamDetailsQuickLinks = ({ links, teamColor }: TeamDetailsQuickLinksProps) => {
    if (!links || links.length === 0) return null;

    const filteredLinks = links.filter((link) => {
        const linkText = link.text.toLowerCase();
        return (
            linkText.includes("clubhouse") ||
            linkText.includes("roster") ||
            linkText.includes("stats") ||
            linkText.includes("schedule")
        );
    });

    if (filteredLinks.length === 0) return null;

    return (
        <>
            <Divider sx={{ my: 2 }} />
            <Box>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                    Quick Links
                </Typography>
                <Box sx={quickLinksContainerStyles}>
                    {filteredLinks.map((link, index) => (
                        <Link
                            key={index}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            underline="none"
                            sx={getLinkStyles(teamColor)}
                        >
                            <Typography variant="body1" sx={quickLinkTextStyles}>
                                {link.text}
                            </Typography>
                            <OpenInNewIcon sx={quickLinkIconStyles} />
                        </Link>
                    ))}
                </Box>
            </Box>
        </>
    );
};
