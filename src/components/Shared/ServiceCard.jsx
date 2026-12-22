import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

export default function ServiceCard({
  title,
  description,
  icon,
  path,
}) {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        width: { xs: "100%", sm: 280 },
        bgcolor: "#1E1E1E",
        color: "white",
        border: "1px solid #FFC107",
        borderRadius: 3,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-8px)",
        },
      }}
    >
      <CardContent>
        <Box sx={{ color: "#FFC107", mb: 2 }}>
          {icon}
        </Box>

        <Typography
          variant="h5"
          sx={{ color: "#FFC107", mb: 2 }}
        >
          {title}
        </Typography>

        <Typography sx={{ mb: 3 }}>
          {description}
        </Typography>

        <Button
          variant="outlined"
          sx={{
            color: "#FFC107",
            borderColor: "#FFC107",
          }}
          onClick={() => navigate(path)}
        >
          Learn More
        </Button>
      </CardContent>
    </Card>
  );
}