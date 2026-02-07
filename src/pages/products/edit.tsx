import { useForm } from "@refinedev/react-hook-form";
import { Edit } from "@refinedev/mui";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

interface IProduct {
  id: number;
  name: string;
  material: string;
  description: string;
  price: number;
}

export const ProductEdit = () => {
  const {
    saveButtonProps,
    refineCore: { queryResult },
    register,
    formState: { errors },
  } = useForm<IProduct>();

  return (
    <Edit saveButtonProps={saveButtonProps}>
      <Box
        component="form"
        sx={{ display: "flex", flexDirection: "column" }}
        autoComplete="off"
      >
        <TextField
          id="name"
          {...register("name", {
            required: "This field is required",
          })}
          error={!!errors.name}
          helperText={errors.name?.message}
          margin="normal"
          fullWidth
          label="Name"
          name="name"
          autoFocus
        />
        <TextField
          id="material"
          {...register("material", {
            required: "This field is required",
          })}
          error={!!errors.material}
          helperText={errors.material?.message}
          margin="normal"
          fullWidth
          label="Material"
          name="material"
        />
        <TextField
          id="description"
          {...register("description", {
            required: "This field is required",
          })}
          error={!!errors.description}
          helperText={errors.description?.message}
          margin="normal"
          label="Description"
          multiline
          rows={4}
        />
        <TextField
          id="price"
          {...register("price", {
            required: "This field is required",
          })}
          error={!!errors.price}
          helperText={errors.price?.message}
          margin="normal"
          fullWidth
          label="Price"
          name="price"
          type="number"
        />
      </Box>
    </Edit>
  );
};
