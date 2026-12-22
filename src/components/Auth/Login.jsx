import { Box, Button, Paper, TextField, Typography, Divider } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <Box sx={{ bgcolor: "#121212", p: 4, minHeight: "80vh" }}>
      <Paper sx={{ maxWidth: 450, mx: "auto", p: 3 }}>

        <Typography variant="h4" mb={2}>
          Welcome Back
        </Typography>

        <Divider sx={{ mb: 3 }}>Continue Your Journey</Divider>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

          <TextField label="Email" name="email" type="email"
            value={data.email} onChange={handleChange} />

          <TextField label="Password" name="password" type="password"
            value={data.password} onChange={handleChange} />

          <Button
            variant="contained"
            sx={{ bgcolor: "#FFC107", color: "black" }}
            onClick={() => login(data)}
          >
            Login
          </Button>

          <Button onClick={() => navigate("/register")}>
            Don't have an account? Register
          </Button>

        </Box>
      </Paper>
    </Box>
  );
}