import { Box, Typography } from "@mui/material";
import MembershipCard from "../components/Shared/MembershipCard";

export default function Join() {
  return (
    <Box sx={{ bgcolor: "#121212", color: "white",
      minHeight: "80vh", p: 4, textAlign: "center" }}>

      <Typography variant="h3" color="#FFC107" mb={4}>
        Membership Plans
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center",
        flexWrap: "wrap", gap: 3 }}>

        <MembershipCard
          title="Bronze"
          price={25}
          duration="1 Month"
        />

        <MembershipCard
          title="Silver"
          price={60}
          duration="3 Months"
        />

        <MembershipCard
          title="Gold"
          price={100}
          duration="6 Months"
        />

      </Box>
    </Box>
  );
}