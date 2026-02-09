import { useState } from "react";
import { Card, CardContent, Typography, Modal, Box } from "@mui/material";
import type { Game } from "../types";
import { GameStatusChip, GameDetails, FormattedDateTime } from "./index";

const modalStyle = {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: "90%", sm: 600 },
    maxHeight: "90vh",
    overflow: "auto",
    bgcolor: "background.paper",
    boxShadow: 24,
    p: 4,
};

export const GameCard = ({ game }: { game: Game }) => {
    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    return (
        <>
            <Card
                onClick={handleOpen}
                sx={{
                    cursor: "pointer",
                    "&:hover": {
                        boxShadow: 6,
                    },
                }}
            >
                <CardContent>
                    <Typography variant="subtitle1" fontWeight="bold">
                        {game.name}
                    </Typography>
                    <Typography variant="body2" fontWeight="medium">
                        {game.shortName}
                    </Typography>
                    <FormattedDateTime date={game.date} />
                    <GameStatusChip status={game.status} />
                </CardContent>
            </Card>

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="game-modal-title"
            >
                <Box sx={modalStyle}>
                    {open && <GameDetails gameId={game.id} />}
                </Box>
            </Modal>
        </>
    );
};
