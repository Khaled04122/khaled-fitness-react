import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <>
      <Box
        sx={{
          minHeight: "80vh",
          bgcolor: "#121212",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: 3,
          p: 4,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            color: "#FFC107",
            fontWeight: "bold",
            fontSize: { xs: "40px", md: "65px" },
          }}
        >
          Khaled Fitness
        </Typography>

        <Typography variant="h5">
          Build Your Body. Build Your Future.
        </Typography>

        <Typography sx={{ maxWidth: "600px" }}>
          Start your fitness journey with professional
          training, nutrition plans, and fitness tools.
        </Typography>

        <Button
          variant="contained"
          sx={{
            bgcolor: "#FFC107",
            color: "black",
            fontWeight: "bold",
            px: 4,
            py: 1.5,
            "&:hover": {
              bgcolor: "#E0A800",
            },
          }}
          onClick={() => navigate("/join")}
        >
          Join Us Now
        </Button>
      </Box>
    </>
  );
}