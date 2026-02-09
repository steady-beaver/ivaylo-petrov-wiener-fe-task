import { Box, Typography, Divider } from "@mui/material";
import type { Venue } from "../../../types";
import { venueDetailsBoxStyles } from "../TeamDetails.styles";

interface TeamDetailsVenueProps {
    venue?: Venue;
}

export const TeamDetailsVenue = ({ venue }: TeamDetailsVenueProps) => {
    if (!venue) return null;

    return (
        <>
            <Divider sx={{ my: 2 }} />
            <Box>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                    Venue
                </Typography>
                <Typography variant="body1" gutterBottom>
                    <strong>{venue.fullName}</strong>
                </Typography>
                {venue.address && (
                    <Typography variant="body2" color="text.secondary">
                        {venue.address.city}
                        {venue.address.state && `, ${venue.address.state}`}
                    </Typography>
                )}
                <Box sx={venueDetailsBoxStyles}>
                    {venue.capacity && (
                        <Typography variant="body2">
                            Capacity: {venue.capacity.toLocaleString()}
                        </Typography>
                    )}
                    {venue.grass !== undefined && (
                        <Typography variant="body2">
                            Surface: {venue.grass ? "Grass" : "Turf"}
                        </Typography>
                    )}
                    {venue.indoor !== undefined && (
                        <Typography variant="body2">
                            {venue.indoor ? "Indoor" : "Outdoor"}
                        </Typography>
                    )}
                </Box>
            </Box>
        </>
    );
};
