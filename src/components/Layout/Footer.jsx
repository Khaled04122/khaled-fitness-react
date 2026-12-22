import {
  Box,
  Typography,
  Button,
  Divider,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <>
      <Box
        sx={{
          bgcolor: "#121212",
          color: "white",
          p: 4,
          borderTop: "2px solid #FFC107",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            gap: 4,
          }}
        >
          <Box>
            <Typography
              variant="h5"
              sx={{ color: "#FFC107", fontWeight: "bold" }}
            >
              Khaled Fitness
            </Typography>

            <Typography sx={{ mt: 2 }}>
              Build Your Body. Build Your Future.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h6" color="#FFC107">
              Quick Links
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <Button
                sx={{ color: "white" }}
                onClick={() => navigate("/")}
              >
                Home
              </Button>

              <Button
                sx={{ color: "white" }}
                onClick={() => navigate("/about")}
              >
                About
              </Button>

              <Button
                sx={{ color: "white" }}
                onClick={() => navigate("/calculator")}
              >
                Calculator
              </Button>

              <Button
                sx={{ color: "white" }}
                onClick={() => navigate("/join")}
              >
                Join Us
              </Button>
            </Box>
          </Box>

          <Box>
            <Typography variant="h6" color="#FFC107">
              Working Hours
            </Typography>

            <Typography sx={{ mt: 2 }}>
              Contact us for more information.
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ bgcolor: "#555", my: 3 }} />

        <Typography textAlign="center">
          © {new Date().getFullYear()} Khaled Fitness.
          All Rights Reserved.
        </Typography>
      </Box>
    </>
  );
}