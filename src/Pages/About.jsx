import { Box, Typography, Divider } from "@mui/material";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import GroupsIcon from "@mui/icons-material/Groups";
import ServiceCard from "../components/Shared/ServiceCard";

export default function About() {
  return (
    <Box sx={{ bgcolor: "#121212", color: "white", p: 4, textAlign: "center" }}>

      <Typography variant="h3" color="#FFC107" mb={3}>
        About Us
      </Typography>

      <Typography variant="h5" mb={2}>
        Welcome to Khaled Fitness
      </Typography>

      <Typography>
        Our mission is to help you achieve your fitness
        goals through training and healthy nutrition.
      </Typography>

      <Divider sx={{ bgcolor: "#FFC107", my: 4 }} />

      <Typography variant="h4" color="#FFC107" mb={3}>
        Why Choose Us?
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 3 }}>

        <ServiceCard
          title="Modern Equipment"
          description="Train with modern fitness equipment."
          icon={<FitnessCenterIcon />}
          path="/join"
        />

        <ServiceCard
          title="Achieve Your Goals"
          description="Improve your health and fitness."
          icon={<EmojiEventsIcon />}
          path="/calculator"
        />

        <ServiceCard
          title="Fitness Community"
          description="Become part of our fitness community."
          icon={<GroupsIcon />}
          path="/join"
        />

      </Box>
    </Box>
  );
}