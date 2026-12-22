import { Box, Typography, Paper } from "@mui/material";
import { useState } from "react";
import { useAuth } from "../../Hooks/useAuth";
import Sidebar from "./Sidebar";
import ManageUsers from "./ManageUsers";

export default function AdminDashboard() {

    const { currentUser, users } = useAuth();

    const [page, setPage] = useState("dashboard");
    const members = users.filter(
        (user) => user.role === "user" && user.membership
    );

    const goldMembers = members.filter(
        (user) => user.membership.title === "Gold"
    );

    const silverMembers = members.filter(
        (user) => user.membership.title === "Silver"
    );

    const bronzeMembers = members.filter(
        (user) => user.membership.title === "Bronze"
    );
    return (
        <Box sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            minHeight: "80vh",
            bgcolor: "#121212",
            color: "white"
        }}>

            <Sidebar setPage={setPage} />

            <Box sx={{
                flex: 1,
                minWidth: 0,
                p: { xs: 2, md: 4 }
            }}>

                {page === "dashboard" && (
                    <>
                        <Typography variant="h4" color="primary">
                            Hello {currentUser.name}
                        </Typography>

                        <Paper sx={{ p: 3, mt: 3 }}>
                            <Box sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 2,
                                mt: 3
                            }}>

                                <Paper sx={{ p: 3, flex: 1, minWidth: 130 }}>
                                    <Typography>Total Members</Typography>
                                    <Typography variant="h3" color="primary">
                                        {members.length}
                                    </Typography>
                                </Paper>

                                <Paper sx={{ p: 3, flex: 1, minWidth: 130 }}>
                                    <Typography>Gold Members</Typography>
                                    <Typography variant="h3" color="#FFC107">
                                        {goldMembers.length}
                                    </Typography>
                                </Paper>

                                <Paper sx={{ p: 3, flex: 1, minWidth: 130 }}>
                                    <Typography>Silver Members</Typography>
                                    <Typography variant="h3" color="#C0C0C0">
                                        {silverMembers.length}
                                    </Typography>
                                </Paper>

                                <Paper sx={{ p: 3, flex: 1, minWidth: 130 }}>
                                    <Typography>Bronze Members</Typography>
                                    <Typography variant="h3" color="#CD7F32">
                                        {bronzeMembers.length}
                                    </Typography>
                                </Paper>

                            </Box>
                            <Typography variant="h5">
                                Total Accounts
                            </Typography>

                            <Typography variant="h3" color="primary">
                                {users.length}
                            </Typography>
                        </Paper>
                    </>
                )}

                {page === "users" && <ManageUsers />}

            </Box>
        </Box>
    );
}