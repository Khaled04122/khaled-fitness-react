import { Box, Typography, Paper, Button } from "@mui/material";
import { useAuth } from "../../Hooks/useAuth";
import { useNavigate } from "react-router-dom";
import WeightTracker from "./WeightTracker";
export default function UserDashboard() {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <Box sx={{ bgcolor: "#121212", color: "white", p: 4, minHeight: "80vh" }}>

            <Typography variant="h3" color="#FFC107" mb={3}>
                Welcome {currentUser.name}
            </Typography>

            <Paper sx={{ p: 3, maxWidth: 500, mx: "auto" }}>

                <Typography variant="h5" mb={3}>
                    My Profile
                </Typography>

                <Typography>Name: {currentUser.name}</Typography>
                <Typography>Email: {currentUser.email}</Typography>
                <Typography>Role: {currentUser.role}</Typography>
                <Paper sx={{
                    p: 2,
                    mt: 3,
                    border: "1px solid #FFC107"
                }}>

                    <Typography variant="h5" color="primary" mb={2}>
                        My Membership
                    </Typography>

                    {currentUser.membership ? (
                        <>
                            <Typography>
                                Plan: {currentUser.membership.title}
                            </Typography>

                            <Typography>
                                Price: {currentUser.membership.price} JD
                            </Typography>

                            <Typography>
                                Duration: {currentUser.membership.duration}
                            </Typography>
                        </>
                    ) : (
                        <Typography>
                            You have no membership yet.
                        </Typography>
                    )}

                </Paper>

                <Paper sx={{
                    p: 2,
                    mt: 3,
                    border: "1px solid #FFC107"
                }}>

                    <Typography variant="h5" color="primary" mb={2}>
                        My Fitness Results
                    </Typography>

                    {currentUser.fitnessResult ? (
                        <>
                            <Typography>
                                BMI: {currentUser.fitnessResult.bmi}
                            </Typography>

                            <Typography>
                                Category: {currentUser.fitnessResult.category}
                            </Typography>

                            <Typography>
                                BMR: {currentUser.fitnessResult.bmr} kcal/day
                            </Typography>

                            <Typography>
                                TDEE: {currentUser.fitnessResult.tdee} kcal/day
                            </Typography>

                            <Typography>
                                Daily Calories: {currentUser.fitnessResult.calories} kcal
                            </Typography>
                        </>
                    ) : (
                        <Typography>
                            No saved fitness results.
                        </Typography>
                    )}
                      <WeightTracker />
                    <Button
                        variant="outlined"
                        fullWidth
                        sx={{ mt: 2 }}
                        onClick={() => navigate("/calculator")}
                    >
                        Calculate Again
                    </Button>

                </Paper>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 3 }}>

                    <Button variant="contained"
                        onClick={() => navigate("/calculator")}>
                        Fitness Calculator
                    </Button>

                    <Button variant="contained"
                        onClick={() => navigate("/nutrition")}>
                        Nutrition Plans
                    </Button>

                    <Button variant="contained"
                        onClick={() => navigate("/join")}>
                        Membership Plans
                    </Button>

                    <Button variant="outlined" color="error"
                        onClick={logout}>
                        Logout
                    </Button>

                </Box>
            </Paper>
        </Box>

    );
}