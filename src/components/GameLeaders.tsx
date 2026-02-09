import { useState } from "react";
import { Box, Typography, Avatar, Divider } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import type { Competitor, Leader } from "../types";

interface GameLeadersProps {
    awayTeam?: Competitor;
    homeTeam?: Competitor;
}

export const GameLeaders = ({ awayTeam, homeTeam }: GameLeadersProps) => {
    const [imageLoaded, setImageLoaded] = useState<Record<string, boolean>>({});

    if (!awayTeam?.leaders && !homeTeam?.leaders) {
        return null;
    }

    const awayLeaders = awayTeam?.leaders?.slice(0, 3) || [];
    const homeLeaders = homeTeam?.leaders?.slice(0, 3) || [];

    const handleImageLoad = (athleteId: string) => {
        setImageLoaded(prev => ({ ...prev, [athleteId]: true }));
    };

    return (
        <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ textAlign: "center" }}>
                Game Leaders
            </Typography>

            {awayLeaders.map((awayLeader: Leader, idx: number) => {
                const homeLeader = homeLeaders[idx];
                const awayTopLeader = awayLeader.leaders[0];
                const homeTopLeader = homeLeader?.leaders[0];

                return (
                    <Box key={idx} sx={{ mb: 2 }}>
                        <Box display="flex" alignItems="center" gap={2}>
                            {/* Away Team Player */}
                            <Box flex={1} display="flex" alignItems="center" gap={1} justifyContent="flex-end">
                                <Typography variant="body2" fontWeight="medium">
                                    {awayTopLeader?.athlete?.shortName}
                                    {awayTopLeader?.athlete?.position?.abbreviation && (
                                        <Typography component="span" variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
                                            ({awayTopLeader.athlete.position.abbreviation})
                                        </Typography>
                                    )}
                                    <Typography component="span" variant="body2" fontWeight="bold" color="primary" sx={{ ml: 1 }}>
                                        {awayTopLeader?.displayValue}
                                    </Typography>
                                </Typography>
                                <Avatar
                                    src={awayTopLeader?.athlete?.headshot}
                                    alt={awayTopLeader?.athlete?.shortName}
                                    sx={{
                                        width: 32,
                                        height: 32,
                                        bgcolor: 'grey.400',
                                        '& img': {
                                            objectFit: 'cover',
                                            opacity: imageLoaded[awayTopLeader?.athlete?.id] ? 1 : 0,
                                        }
                                    }}
                                    slotProps={{
                                        img: {
                                            onLoad: () => handleImageLoad(awayTopLeader?.athlete?.id)
                                        }
                                    }}
                                >
                                    <PersonIcon sx={{ color: 'grey.600', fontSize: 20 }} />
                                </Avatar>
                            </Box>

                            {/* Stat Category */}
                            <Box sx={{ minWidth: 60, textAlign: "center" }}>
                                <Typography variant="caption" color="text.secondary" fontWeight="medium">
                                    {awayLeader.shortDisplayName}
                                </Typography>
                            </Box>

                            {/* Home Team Player */}
                            <Box flex={1} display="flex" alignItems="center" gap={1}>
                                <Avatar
                                    src={homeTopLeader?.athlete?.headshot}
                                    alt={homeTopLeader?.athlete?.shortName}
                                    sx={{
                                        width: 32,
                                        height: 32,
                                        bgcolor: 'grey.400',
                                        '& img': {
                                            objectFit: 'cover',
                                            opacity: imageLoaded[homeTopLeader?.athlete?.id] ? 1 : 0,
                                            transition: 'opacity 0.2s ease-in'
                                        }
                                    }}
                                    slotProps={{
                                        img: {
                                            onLoad: () => handleImageLoad(homeTopLeader?.athlete?.id)
                                        }
                                    }}
                                >
                                    <PersonIcon sx={{ color: 'grey.600', fontSize: 20 }} />
                                </Avatar>
                                <Typography variant="body2" fontWeight="medium">
                                    <Typography component="span" variant="body2" fontWeight="bold" color="primary" sx={{ mr: 1 }}>
                                        {homeTopLeader?.displayValue}
                                    </Typography>
                                    {homeTopLeader?.athlete?.shortName}
                                    {homeTopLeader?.athlete?.position?.abbreviation && (
                                        <Typography component="span" variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
                                            ({homeTopLeader.athlete.position.abbreviation})
                                        </Typography>
                                    )}
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                );
            })}
        </>
    );
};
