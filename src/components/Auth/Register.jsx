import { Box, Button, Paper, TextField, Typography, Divider } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <Box sx={{ bgcolor: "#121212", p: 4, minHeight: "80vh" }}>
      <Paper sx={{ maxWidth: 450, mx: "auto", p: 3 }}>

        <Typography variant="h4" mb={2}>
          Create Account
        </Typography>

        <Divider sx={{ mb: 3 }}>Start Your Journey</Divider>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

          <TextField label="Full Name" name="name"
            value={data.name} onChange={handleChange} />

          <TextField label="Email" name="email" type="email"
            value={data.email} onChange={handleChange} />

          <TextField label="Password" name="password" type="password"
            value={data.password} onChange={handleChange} />

          <TextField label="Confirm Password" name="confirmPassword"
            type="password" value={data.confirmPassword}
            onChange={handleChange} />

          <Button
            variant="contained"
            sx={{ bgcolor: "#FFC107", color: "black" }}
            onClick={() => register(data)}
          >
            Register
          </Button>

          <Button onClick={() => navigate("/login")}>
            Already have an account? Login
          </Button>

        </Box>
      </Paper>
    </Box>
  );
}