import { styled } from "@mui/material/styles";
import { Card, CardMedia, Box, Typography } from "@mui/material";

export const StyledCard = styled(Card)(() => ({
    maxWidth: 400,
}));

export const StyledCardMedia = styled(CardMedia)(({ theme }) => ({
    objectFit: "contain",
    backgroundColor: theme.palette.grey[100],
    padding: theme.spacing(2),
})) as typeof CardMedia;

export const TitleBox = styled(Box)(({ theme }) => ({
    marginBottom: theme.spacing(2),
})) as typeof Box;

export const AbbreviationTypography = styled(Typography)(() => ({
    fontWeight: 600,
}));

export const NameTypography = styled(Typography)(({ theme }) => ({
    color: theme.palette.text.primary,
}));

export const SeasonBox = styled(Box)(({ theme }) => ({
    marginBottom: theme.spacing(2),
})) as typeof Box;

export const SeasonTypography = styled(Typography)(({ theme }) => ({
    color: theme.palette.text.secondary,
}));
