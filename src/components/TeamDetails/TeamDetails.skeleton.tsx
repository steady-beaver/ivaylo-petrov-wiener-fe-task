import { Box, Divider, Paper, Skeleton } from "@mui/material";

export const TeamDetailsSkeleton = () => {
    return (
        <Box>
            {/* Record & Streak Skeleton */}
            <Box sx={{ mb: 1, display: "flex", flexDirection: "column", gap: 1 }}>
                <Skeleton variant="text" width="60%" height={24} />
                <Skeleton variant="text" width="40%" height={24} />
            </Box>

            {/* Stats Tabs Skeleton */}
            <Box sx={{ mb: 2 }}>
                <Skeleton variant="rectangular" width="100%" height={48} sx={{ mb: 2 }} />
                <Skeleton variant="rectangular" width="100%" height={200} />
            </Box>

            {/* Venue Skeleton */}
            <Divider sx={{ my: 2 }} />
            <Box>
                <Skeleton variant="text" width={100} height={32} sx={{ mb: 1 }} />
                <Skeleton variant="text" width="80%" height={24} />
                <Skeleton variant="text" width="60%" height={20} />
                <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                    <Skeleton variant="text" width={120} height={20} />
                    <Skeleton variant="text" width={100} height={20} />
                </Box>
            </Box>

            {/* Next Game Skeleton */}
            <Divider sx={{ my: 2 }} />
            <Box>
                <Skeleton variant="text" width={120} height={32} sx={{ mb: 1 }} />
                <Paper variant="outlined" sx={{ p: 2 }}>
                    <Skeleton variant="text" width="60%" height={24} />
                    <Skeleton variant="text" width="80%" height={20} />
                    <Skeleton variant="text" width="70%" height={20} />
                </Paper>
            </Box>

            {/* Roster Skeleton */}
            <Divider sx={{ my: 2 }} />
            <Box>
                <Skeleton variant="text" width={150} height={32} sx={{ mb: 1 }} />
                <Box sx={{ border: "1px solid", borderColor: "divider", borderRadius: 1, p: 2 }}>
                    {[...Array(6)].map((_, i) => (
                        <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                            <Skeleton variant="circular" width={40} height={40} />
                            <Box sx={{ flexGrow: 1 }}>
                                <Skeleton variant="text" width="60%" height={20} />
                                <Skeleton variant="text" width="30%" height={16} />
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};
