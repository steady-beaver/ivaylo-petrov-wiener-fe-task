import {
  Card,
  CardContent,
  Box,
  Typography,
  CardActionArea,
} from "@mui/material";
import type { TeamItem } from "../types";

interface TeamCardProps {
  teamItem: TeamItem;
  onClick?: (teamId: string) => void;
}

export const TeamCard = ({ teamItem, onClick }: TeamCardProps) => {
  const { team } = teamItem;

  const handleClick = () => {
    if (onClick) {
      onClick(team.id);
    }
  };

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 4,
          cursor: "pointer",
        },
      }}
    >
      <CardActionArea onClick={handleClick} sx={{ height: "100%" }}>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            {/* Team Logo */}
            {team.logos?.[0]?.href && (
              <Box
                component="img"
                src={team.logos[0].href}
                alt={team.displayName}
                sx={{
                  width: 80,
                  height: 80,
                  objectFit: "contain",
                }}
              />
            )}

            {/* Team Name */}
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                {team.displayName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {team.abbreviation}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};
