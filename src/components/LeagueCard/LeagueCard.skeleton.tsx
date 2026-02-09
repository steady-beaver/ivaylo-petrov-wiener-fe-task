import { Box, Card, CardContent, Skeleton } from "@mui/material";

export const LeagueCardSkeleton = () => {
    return (
        <Card sx={{ maxWidth: 400 }}>
            {/* Card Image Skeleton */}
            <Skeleton variant="rectangular" height={200} />
            
            <CardContent>
                {/* Abbreviation Skeleton */}
                <Box sx={{ mb: 2 }}>
                    <Skeleton variant="text" width="40%" height={32} sx={{ mb: 1 }} />
                    <Skeleton variant="text" width="70%" height={28} />
                </Box>

                {/* Season Dates Skeleton */}
                <Box sx={{ mb: 2 }}>
                    <Skeleton variant="text" width="90%" height={20} />
                </Box>
            </CardContent>
        </Card>
    );
};
