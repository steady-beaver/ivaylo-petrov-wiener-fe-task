import { CardContent, CardActionArea } from "@mui/material";
import { formatDateForDisplay } from "../../utils";
import {
    StyledCard,
    StyledCardMedia,
    TitleBox,
    AbbreviationTypography,
    NameTypography,
    SeasonBox,
    SeasonTypography,
} from "./LeagueCard.styles";

interface LeagueCardProps {
    league: {
        name: string;
        abbreviation: string;
        logos?: Array<{ rel: string[]; href: string }>;
        season?: {
            startDate: string;
            endDate: string;
        };
    };
    onClick: () => void;
}

export const LeagueCard = ({ league, onClick }: LeagueCardProps) => {
    const defaultLogo = league.logos?.find((logo) => logo.rel.includes("default"));

    return (
        <StyledCard>
            <CardActionArea onClick={onClick}>
                {defaultLogo && (
                    <StyledCardMedia
                        component="img"
                        height="200"
                        image={defaultLogo.href}
                        alt={league.name}
                    />
                )}
                <CardContent>
                    <TitleBox>
                        <AbbreviationTypography variant="h5" gutterBottom>
                            {league.abbreviation}
                        </AbbreviationTypography>
                        <NameTypography variant="h6" gutterBottom>
                            {league.name}
                        </NameTypography>
                    </TitleBox>

                    <SeasonBox>
                        <SeasonTypography variant="body2">
                            <strong>Season Dates:</strong> {league.season ? `${formatDateForDisplay(league.season.startDate)} - ${formatDateForDisplay(league.season.endDate)}` : 'N/A'}
                        </SeasonTypography>
                    </SeasonBox>
                </CardContent>
            </CardActionArea>
        </StyledCard>
    );
};
