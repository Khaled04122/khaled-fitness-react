import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#FFC107",
            contrastText: "#000000",
        },
        secondary: {
            main: "#121212",
        },
        background: {
            default: "#121212",
            paper: "#1E1E1E",
        },
        text: {
            primary: "#FFFFFF",
            secondary: "#BDBDBD",
        },
        mode: "dark",
    },

    typography: {
        fontFamily: "Arial, sans-serif",
        button: {
            fontWeight: "bold",
        },
    },

    shape: {
        borderRadius: 10,
    },
});

export default theme;