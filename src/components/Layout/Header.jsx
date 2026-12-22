import { AppBar, Toolbar, Typography, MenuList, MenuItem } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Hooks/useAuth";

export default function Header() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  return (
    <AppBar position="static"
      sx={{ bgcolor: "#121212", p: 2, borderBottom: "2px solid #FFC107" }}>

      <Toolbar sx={{ display: "flex", justifyContent: "space-between",
        flexDirection: { xs: "column", md: "row" } }}>

        <Typography variant="h4" color="#FFC107" fontWeight="bold">
          Khaled Fitness
        </Typography>

        <MenuList sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>

          <MenuItem onClick={() => navigate("/")}>Home</MenuItem>
          <MenuItem onClick={() => navigate("/about")}>About</MenuItem>
          <MenuItem onClick={() => navigate("/calculator")}>Calculator</MenuItem>
          <MenuItem onClick={() => navigate("/nutrition")}>Nutrition</MenuItem>
          <MenuItem onClick={() => navigate("/join")}>Join Us</MenuItem>

          {!currentUser && (
            <>
              <MenuItem onClick={() => navigate("/login")}>Login</MenuItem>
              <MenuItem onClick={() => navigate("/register")}>Register</MenuItem>
            </>
          )}

          {currentUser && (
            <>
              <MenuItem sx={{ color: "#FFC107" }}>
                {currentUser.name}
              </MenuItem>

              {currentUser.role === "admin" && (
                <MenuItem onClick={() => navigate("/admin/dashboard")}>
                  Dashboard
                </MenuItem>
              )}

              {currentUser.role === "user" && (
                <MenuItem onClick={() => navigate("/user/dashboard")}>
                  Dashboard
                </MenuItem>
              )}

              <MenuItem onClick={logout}>Logout</MenuItem>
            </>
          )}

        </MenuList>
      </Toolbar>
    </AppBar>
  );
}