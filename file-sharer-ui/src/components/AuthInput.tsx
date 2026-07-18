import { Box, TextField, IconButton } from "@mui/material";
import { ReactNode } from "react";

interface AuthInputProps {
  icon: ReactNode;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  endIcon?: ReactNode;
  onEndIconClick?: () => void;
}

export default function AuthInput({
  icon,
  placeholder,
  type = "text",
  value,
  onChange,
  endIcon,
  onEndIconClick,
}: AuthInputProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        bgcolor: "#ffffff",
        borderRadius: 3,
        p: 0.5,
        px: 2,
        border: "1px solid #e2e8f0",
        transition: "all 0.2s ease-in-out",
        "&:focus-within": {
          borderColor: "#3b82f6",
          boxShadow: "0 0 0 4px rgba(59,130,246,0.1)",
        },
      }}
    >
      <Box sx={{ color: "#94a3b8", mr: 1.5, display: "flex" }}>{icon}</Box>
      <TextField
        type={type}
        variant="standard"
        placeholder={placeholder}
        fullWidth
        value={value}
        onChange={onChange}
        InputProps={{ disableUnderline: true }}
        sx={{
          input: {
            color: "#0f172a",
            py: 1.5,
            fontSize: "0.95rem",
            "&::placeholder": { color: "#94a3b8", opacity: 1 },
          },
        }}
      />
      {endIcon && (
        <IconButton
          size="small"
          onClick={onEndIconClick}
          sx={{ color: "#94a3b8" }}
        >
          {endIcon}
        </IconButton>
      )}
    </Box>
  );
}
