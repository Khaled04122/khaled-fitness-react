import {
    Card, CardContent, Typography, Button
} from "@mui/material";

import { useAuth } from "../../Hooks/useAuth";

export default function MembershipCard({ title, price, duration }) {

    const { subscribe } = useAuth();

    return (
        <Card sx={{
            bgcolor: "#1E1E1E",
            color: "white",
            border: "1px solid #FFC107",
            width: 280,
            textAlign: "center",
            p: 2
        }}>

            <CardContent>

                <Typography variant="h4" color="primary">
                    {title}
                </Typography>

                <Typography variant="h3" my={3}>
                    {price} JD
                </Typography>

                <Typography mb={3}>
                    {duration}
                </Typography>

                <Button
                    variant="contained"
                    fullWidth
                    onClick={() => subscribe(title, price, duration)}
                >
                    Join Now
                </Button>

            </CardContent>

        </Card>
    );
}