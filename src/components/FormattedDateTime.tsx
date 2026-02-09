import { Typography } from "@mui/material";

interface FormattedDateTimeProps {
    date: string;
    variant?: "body2" | "body1";
    color?: string;
    sx?: object;
}

export const FormattedDateTime = ({
    date,
    variant = "body2",
    color = "text.secondary",
    sx = {}
}: FormattedDateTimeProps) => {
    return (
        <Typography variant={variant} color={color} sx={sx}>
            {new Date(date).toLocaleString(undefined, {
                dateStyle: 'medium',
                timeStyle: 'long'
            })}
        </Typography>
    );
};
