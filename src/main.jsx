import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { ThemeProvider } from "styled-components";
import {
  ThemeProvider as MuiThemeProvider,
  createTheme,
} from "@mui/material/styles";
import theme from "./styles/Theme";
import GlobalStyles from "./styles/GlobalStyles";

// Create a MUI theme instance
const muiTheme = createTheme({
  palette: {
    primary: {
      main: theme.colors.primary,
    },
    secondary: {
      main: theme.colors.secondary,
    },
    background: {
      default: theme.colors.background,
      paper: theme.colors.cardBg,
    },
    text: {
      primary: theme.colors.text,
      secondary: theme.colors.textSecondary,
    },
  },
  typography: {
    fontFamily: theme.fonts.primary,
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MuiThemeProvider theme={muiTheme}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <App />
      </ThemeProvider>
    </MuiThemeProvider>
  </React.StrictMode>,
);
