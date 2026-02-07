import { useShow } from "@refinedev/core";
import { Show, NumberField } from "@refinedev/mui";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";

interface IProduct {
  id: number;
  name: string;
  material: string;
  description: string;
  price: number;
}

export const ProductShow = () => {
  const { queryResult } = useShow<IProduct>();
  const { data, isLoading } = queryResult;
  const record = data?.data;

  return (
    <Show isLoading={isLoading}>
      <Stack gap={1}>
        <Typography variant="body1" fontWeight="bold">
          Id
        </Typography>
        <Typography variant="body2">{record?.id}</Typography>

        <Typography variant="body1" fontWeight="bold">
          Name
        </Typography>
        <Typography variant="body2">{record?.name}</Typography>

        <Typography variant="body1" fontWeight="bold">
          Material
        </Typography>
        <Typography variant="body2">{record?.material}</Typography>

        <Typography variant="body1" fontWeight="bold">
          Description
        </Typography>
        <Typography variant="body2">{record?.description}</Typography>

        <Typography variant="body1" fontWeight="bold">
          Price
        </Typography>
        <NumberField
          value={record?.price}
          options={{ style: "currency", currency: "USD" }}
        />
      </Stack>
    </Show>
  );
};
