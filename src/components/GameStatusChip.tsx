import { Chip } from "@mui/material";
import type { Game } from "../types";

const getStatusProps = (status: Game["status"]) => {
  const statusName = status.type.name;

  if (statusName === "STATUS_SCHEDULED") {
    return {
      label: "SCHEDULED",
      color: "primary" as const,
      sx: { color: "white", backgroundColor: "primary.main" },
    };
  }

  if (statusName === "STATUS_FINAL") {
    return {
      label: "FINISHED",
      color: "success" as const,
    };
  }

  if (statusName === "STATUS_IN_PROGRESS") {
    return {
      label: "LIVE",
      color: "warning" as const,
    };
  }

  // Default fallback
  return {
    label: status.type.name,
    color: "default" as const,
  };
};

export const GameStatusChip = ({ status }: { status: Game["status"] }) => {
  const statusProps = getStatusProps(status);

  return (
    <Chip
      label={statusProps.label}
      color={statusProps.color}
      size="small"
      sx={{ mt: 1, ...statusProps.sx }}
    />
  );
};
