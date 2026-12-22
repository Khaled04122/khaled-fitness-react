import { Box, Button, Typography } from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import LogoutIcon from "@mui/icons-material/Logout";

import { useAuth } from "../../Hooks/useAuth";

export default function Sidebar({ setPage }) {

    const { logout } = useAuth();

    return (
        <Box sx={{
            bgcolor: "#1E1E1E",
            p: 2,
            width: { xs: "100%", md: 220 },
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 2
        }}>

            <Typography variant="h5" color="primary">
                Admin Panel
            </Typography>

            <Button
                color="inherit"
                startIcon={<DashboardIcon />}
                onClick={() => setPage("dashboard")}
            >
                Dashboard
            </Button>

            <Button
                color="inherit"
                startIcon={<GroupIcon />}
                onClick={() => setPage("users")}
            >
                Manage Users
            </Button>

            <Button
                color="error"
                startIcon={<LogoutIcon />}
                onClick={logout}
            >
                Logout
            </Button>

        </Box>
    );
}