import { Box, Typography, Button, Card } from "@mui/material";
import { useState } from "react";

export default function Nutrition() {
  const [goal, setGoal] = useState("All");

  const plans = [
    {
      title: "Weight Loss",
      food: "Eggs, chicken, salad and fruit",
    },
    {
      title: "Muscle Gain",
      food: "Oats, milk, chicken and rice",
    },
    {
      title: "Maintain Weight",
      food: "Eggs, fish, rice and vegetables",
    },
  ];

  return (
    <Box sx={{ bgcolor: "#121212", color: "white", p: 4 }}>
      <Typography variant="h3" color="#FFC107" mb={3}>
        Nutrition Plans
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Button onClick={() => setGoal("All")}>All</Button>
        <Button onClick={() => setGoal("Weight Loss")}>Lose</Button>
        <Button onClick={() => setGoal("Muscle Gain")}>Gain</Button>
        <Button onClick={() => setGoal("Maintain Weight")}>Maintain</Button>
      </Box>

      {plans.map((plan) => (
        (goal === "All" || goal === plan.title) && (
          <Card key={plan.title} sx={{ p: 3, mb: 2 }}>
            <Typography variant="h5">
              {plan.title}
            </Typography>

            <Typography>{plan.food}</Typography>
          </Card>
        )
      ))}
    </Box>
  );
}