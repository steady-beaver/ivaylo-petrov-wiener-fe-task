import type { SxProps, Theme } from "@mui/material";

export const modalBoxStyles: SxProps<Theme> = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: "95%", sm: 700, md: 800 },
    bgcolor: "background.paper",
    borderRadius: 2,
    boxShadow: 24,
    p: { xs: 2, sm: 3, md: 4 },
    maxHeight: "90vh",
    overflow: "auto",
};

export const getHeaderBoxStyles = (teamColor?: string): SxProps<Theme> => ({
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    alignItems: { xs: "center", sm: "center" },
    textAlign: { xs: "center", sm: "left" },
    gap: { xs: 2, sm: 3 },
    mb: 3,
    pb: 2,
    borderBottom: "3px solid",
    borderColor: teamColor ? `#${teamColor}` : "divider",
});

export const logoStyles: SxProps<Theme> = {
    width: { xs: 80, sm: 100 },
    height: { xs: 80, sm: 100 },
    objectFit: "contain",
};

export const headerContentBoxStyles: SxProps<Theme> = {
    flexGrow: 1,
    width: { xs: "100%", sm: "auto" },
};

export const headerInfoBoxStyles: SxProps<Theme> = {
    display: "flex",
    gap: 1,
    alignItems: { xs: "center", sm: "baseline" },
    mt: 0.5,
    flexDirection: { xs: "column", sm: "row" },
};

export const teamNameStyles = (teamColor?: string): SxProps<Theme> => ({
    color: teamColor ? `#${teamColor}` : "inherit",
    textShadow: teamColor ? "0 1px 2px rgba(0,0,0,0.1)" : "none",
});

export const abbreviationStyles = (teamAltColor?: string): SxProps<Theme> => ({
    color: teamAltColor ? `#${teamAltColor}` : "text.secondary",
    fontWeight: 500,
});

export const standingSummaryStyles = (teamAltColor?: string): SxProps<Theme> => ({
    color: teamAltColor ? `#${teamAltColor}` : "text.secondary",
    fontStyle: "italic",
});

export const getTabsStyles = (teamColor?: string): SxProps<Theme> => ({
    borderBottom: 1,
    borderColor: "divider",
    mb: 2,
    "& .MuiTab-root": {
        color: "text.secondary",
    },
    "& .Mui-selected": {
        color: teamColor ? `#${teamColor} !important` : "primary.main",
    },
    "& .MuiTabs-indicator": {
        backgroundColor: teamColor ? `#${teamColor}` : "primary.main",
    },
});

export const getStatPaperStyles = (teamColor?: string): SxProps<Theme> => ({
    p: 1,
    textAlign: "center",
    borderColor: teamColor ? `#${teamColor}30` : "divider",
    minHeight: 60,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
});

export const statValueStyles: SxProps<Theme> = {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
};

export const statLabelStyles: SxProps<Theme> = {
    textTransform: "capitalize",
    overflow: "hidden",
    textOverflow: "ellipsis",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    lineHeight: 1.2,
    fontSize: { xs: "0.65rem", sm: "0.7rem" },
};

export const homeAwayStatRowStyles: SxProps<Theme> = {
    mb: 1.5,
    py: 1.5,
    display: "flex",
    alignItems: "center",
    gap: { xs: 1, sm: 3 },
};

export const homeAwayValueStyles: SxProps<Theme> = {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
};

export const statNameCenterStyles: SxProps<Theme> = {
    textTransform: "capitalize",
    fontSize: { xs: "0.75rem", sm: "0.875rem" },
};

export const homeAwayStatValueBoxStyles: SxProps<Theme> = {
    flex: { xs: "0 0 25%", sm: "0 0 30%" },
    textAlign: "right",
    pr: { xs: 0.5, sm: 2 },
};

export const homeAwayStatNameBoxStyles: SxProps<Theme> = {
    flex: { xs: "1 1 50%", sm: "0 0 40%" },
    textAlign: "center",
    px: { xs: 0.5, sm: 0 },
};

export const awayStatValueBoxStyles: SxProps<Theme> = {
    flex: { xs: "0 0 25%", sm: "0 0 30%" },
    textAlign: "left",
    pl: { xs: 0.5, sm: 2 },
};

export const getLinkStyles = (teamColor?: string): SxProps<Theme> => ({
    display: "flex",
    alignItems: "center",
    gap: 1,
    py: 1.25,
    px: 1.5,
    borderRadius: 1,
    transition: "background-color 0.2s",
    "&:hover": {
        bgcolor: teamColor ? `#${teamColor}10` : "action.hover",
    },
});

export const getNextGamePaperStyles = (teamColor?: string): SxProps<Theme> => ({
    p: 2,
    borderLeft: "4px solid",
    borderLeftColor: teamColor ? `#${teamColor}` : "primary.main",
    bgcolor: teamColor ? `#${teamColor}08` : "background.paper",
});

export const streakStyles = (streak: number): SxProps<Theme> => ({
    color: streak > 0 ? "success.main" : "error.main",
    fontWeight: 600,
});

export const opponentNameStyles: SxProps<Theme> = {
    cursor: "pointer",
    "&:hover": {
        textDecoration: "underline",
        opacity: 0.8,
    },
    transition: "opacity 0.2s",
};

export const quickLinksContainerStyles: SxProps<Theme> = {
    display: "flex",
    flexDirection: "column",
    gap: 0.5,
};

export const quickLinkTextStyles: SxProps<Theme> = {
    color: "text.primary",
    fontWeight: 500,
};

export const quickLinkIconStyles: SxProps<Theme> = {
    fontSize: 18,
    color: "text.secondary",
};

export const venueDetailsBoxStyles: SxProps<Theme> = {
    display: "flex",
    gap: 2,
    mt: 1,
    flexWrap: "wrap",
};
