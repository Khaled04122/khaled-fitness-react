import {
    Box, Paper, Typography, TextField,
    Button, Divider
} from "@mui/material";

import { useState } from "react";
import { useAuth } from "../../Hooks/useAuth";

export default function WeightTracker() {

    const { currentUser, addWeight } = useAuth();

    const [weight, setWeight] = useState("");

    const history = currentUser.weightHistory || [];

    let firstWeight = 0;
    let currentWeight = 0;
    let difference = 0;

    if (history.length > 0) {
        firstWeight = history[0].weight;
        currentWeight = history[history.length - 1].weight;
        difference = currentWeight - firstWeight;
    }

    return (
        <Paper sx={{
            p: 2,
            mt: 3,
            border: "1px solid #FFC107"
        }}>

            <Typography variant="h5" color="primary" mb={2}>
                Weight Progress Tracker
            </Typography>

            <TextField
                label="Current Weight (kg)"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                fullWidth
            />

            <Button
                variant="contained"
                fullWidth
                sx={{ mt: 2 }}
                onClick={() => {
                    addWeight(weight);
                    setWeight("");
                }}
            >
                Save Weight
            </Button>

            {history.length > 0 && (
                <Box sx={{ mt: 3 }}>

                    <Typography>
                        Starting Weight: {firstWeight} kg
                    </Typography>

                    <Typography>
                        Current Weight: {currentWeight} kg
                    </Typography>

                    <Typography>
                        Weight Change: {difference.toFixed(1)} kg
                    </Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="h6" color="primary">
                        Weight History
                    </Typography>

                    {history.map((item, index) => (
                        <Typography key={index}>
                            {item.date} : {item.weight} kg
                        </Typography>
                    ))}

                </Box>
            )}

        </Paper>
    );
}