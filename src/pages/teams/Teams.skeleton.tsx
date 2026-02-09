import { Box, Container, Skeleton, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";

export const TeamsSkeleton = () => {
    return (
        <Container maxWidth="xl" sx={{ py: 3 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                <Skeleton width={200} />
            </Typography>

            <Grid container spacing={2}>
                {Array.from({ length: 12 }).map((_, index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
                        <Box
                            sx={{
                                borderRadius: 2,
                                overflow: "hidden",
                                border: "1px solid",
                                borderColor: "divider",
                            }}
                        >
                            <Skeleton
                                variant="rectangular"
                                height={200}
                                sx={{ bgcolor: "grey.100" }}
                            />
                            <Box sx={{ p: 2 }}>
                                <Skeleton width="80%" height={32} sx={{ mb: 1 }} />
                                <Skeleton width="60%" height={24} />
                            </Box>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
};
