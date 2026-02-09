import { Box, Typography, Tabs, Tab, Paper } from "@mui/material";
import Grid from "@mui/material/Grid2";
import type { TeamDetailsResponse } from "../../../types";
import { formatStat } from "../../../utils/formatStat";
import {
    getTabsStyles,
    getStatPaperStyles,
    statValueStyles,
    statLabelStyles,
    homeAwayStatRowStyles,
    homeAwayValueStyles,
    statNameCenterStyles,
    streakStyles,
    homeAwayStatValueBoxStyles,
    homeAwayStatNameBoxStyles,
    awayStatValueBoxStyles,
} from "../TeamDetails.styles";

interface TeamDetailsStatsProps {
    detailedTeam?: TeamDetailsResponse["team"];
    teamColor?: string;
    tabValue: number;
    onTabChange: (value: number) => void;
}

export const TeamDetailsStats = ({
    detailedTeam,
    teamColor,
    tabValue,
    onTabChange,
}: TeamDetailsStatsProps) => {
    if (!detailedTeam?.record?.items || detailedTeam.record.items.length === 0) {
        return null;
    }

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
        onTabChange(newValue);
    };

    const totalRecord = detailedTeam.record?.items.find((item) => item.type === "total");

    return (
        <>
            {/* Main Stats Summary */}
            {(() => {
                if (!totalRecord) return null;

                const wins = totalRecord.stats.find((s) => s.name === "wins")?.value;
                const losses = totalRecord.stats.find((s) => s.name === "losses")?.value;
                const ties = totalRecord.stats.find(
                    (s) => s.name === "ties" || s.name === "overtimeLosses"
                )?.value;
                const streak = totalRecord.stats.find((s) => s.name === "streak")?.value;

                return (
                    <Box sx={{ mb: 2, display: "flex", flexDirection: "column", gap: 1 }}>
                        <Typography variant="body1">
                            <strong>Record:</strong> {wins}-{losses}
                            {ties !== undefined && ties > 0 && `-${ties}`}
                        </Typography>
                        {streak !== undefined && streak !== 0 && (
                            <Typography>
                                <strong>Streak:</strong>{" "}
                                <Box component="span" sx={streakStyles(streak)}>
                                    {streak > 0 ? `W${streak}` : `L${Math.abs(streak)}`}
                                </Box>
                            </Typography>
                        )}
                    </Box>
                );
            })()}

            <Box sx={{ mb: 2 }}>
                <Tabs value={tabValue} onChange={handleTabChange} sx={getTabsStyles(teamColor)}>
                    <Tab label="Overall" />
                    <Tab label="Home vs Away" />
                </Tabs>

                {/* Overall Tab */}
                {tabValue === 0 && (() => {
                    if (!totalRecord) return null;

                    return (
                        <Box sx={{ py: 1 }}>
                            <Grid container spacing={1}>
                                {totalRecord.stats.map((stat) => (
                                    <Grid size={{ xs: 6, sm: 4 }} key={stat.name}>
                                        <Paper
                                            variant="outlined"
                                            sx={getStatPaperStyles(teamColor)}
                                        >
                                            <Typography
                                                variant="h6"
                                                fontWeight="bold"
                                                sx={statValueStyles}
                                            >
                                                {formatStat(stat.value)}
                                            </Typography>
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                sx={statLabelStyles}
                                            >
                                                {stat.name.replace(/([A-Z])/g, " $1").trim()}
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    );
                })()}

                {/* Home vs Away Comparison Tab */}
                {tabValue === 1 && (() => {
                    const homeRecord = detailedTeam.record?.items.find(
                        (item) => item.type === "home"
                    );
                    const awayRecord = detailedTeam.record?.items.find(
                        (item) => item.type === "road"
                    );

                    if (!homeRecord || !awayRecord) return null;

                    return (
                        <Box sx={{ py: 2 }}>
                            {homeRecord.stats.map((homeStat) => {
                                const awayStat = awayRecord.stats.find(
                                    (s) => s.name === homeStat.name
                                );

                                if (!awayStat) return null;

                                return (
                                    <Box key={homeStat.name} sx={homeAwayStatRowStyles}>
                                        {/* Home Value */}
                                        <Box sx={homeAwayStatValueBoxStyles}>
                                            <Typography
                                                variant="h6"
                                                fontWeight="bold"
                                                sx={homeAwayValueStyles}
                                            >
                                                {formatStat(homeStat.value)}
                                            </Typography>
                                        </Box>

                                        {/* Stat Name */}
                                        <Box sx={homeAwayStatNameBoxStyles}>
                                            <Typography
                                                variant="body2"
                                                fontWeight="medium"
                                                sx={statNameCenterStyles}
                                            >
                                                {homeStat.name.replace(/([A-Z])/g, " $1").trim()}
                                            </Typography>
                                        </Box>

                                        {/* Away Value */}
                                        <Box sx={awayStatValueBoxStyles}>
                                            <Typography
                                                variant="h6"
                                                fontWeight="bold"
                                                sx={homeAwayValueStyles}
                                            >
                                                {formatStat(awayStat.value)}
                                            </Typography>
                                        </Box>
                                    </Box>
                                );
                            })}
                        </Box>
                    );
                })()}
            </Box>
        </>
    );
};
