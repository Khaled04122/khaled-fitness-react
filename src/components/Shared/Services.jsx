import { Box, Typography } from "@mui/material";
import ServiceCard from "./ServiceCard";

import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import CalculateIcon from "@mui/icons-material/Calculate";
import RestaurantIcon from "@mui/icons-material/Restaurant";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Fitness Training",
      description: "Improve your strength and fitness.",
      icon: <FitnessCenterIcon sx={{ fontSize: 50 }} />,
      path: "/join",
    },
    {
      id: 2,
      title: "Fitness Calculator",
      description: "Calculate your BMI and daily calories.",
      icon: <CalculateIcon sx={{ fontSize: 50 }} />,
      path: "/calculator",
    },
    {
      id: 3,
      title: "Nutrition Plans",
      description: "Discover healthy nutrition plans.",
      icon: <RestaurantIcon sx={{ fontSize: 50 }} />,
      path: "/nutrition",
    },
  ];

  return (
    <Box
      sx={{
        bgcolor: "#121212",
        color: "white",
        textAlign: "center",
        p: 5,
      }}
    >
      <Typography
        variant="h3"
        sx={{
          color: "#FFC107",
          fontWeight: "bold",
          mb: 5,
        }}
      >
        Our Services
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 3,
        }}
      >
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            description={service.description}
            icon={service.icon}
            path={service.path}
          />
        ))}
      </Box>
    </Box>
  );
}