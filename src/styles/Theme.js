const theme = {
  colors: {
    primary: "#FF1A1A", // Neon Red
    secondary: "#B30000", // Dark Red
    background: "#0A0A0A", // Deep Black
    text: "#F5F5F5", // Soft White
    textSecondary: "#BBBBBB", // Light Grey
    cardBg: "rgba(17, 17, 17, 0.85)", // Dark semi-transparent for glass effect
    navBg: "rgba(10, 10, 10, 0.9)", // Dark transparent
    white: "#FFFFFF",
    darkRed: "#800000", // For strong accents
    hover: "rgba(255, 26, 26, 0.1)", // Red hover
  },
  fonts: {
    primary: "'Poppins', sans-serif", // Modern clean sans
    mono: "'Fira Code', monospace",
  },
  breakpoints: {
    mobile: "576px",
    tablet: "768px",
    desktop: "992px",
    largeDesktop: "1200px",
  },
  spacing: {
    sectionPadding: "100px 0",
  },
  shadows: {
    soft: "0 0 20px rgba(255, 26, 26, 0.1)", // Subtle red glow
    hover: "0 0 30px rgba(255, 26, 26, 0.3)", // Stronger red glow
    card: "0 4px 6px rgba(0, 0, 0, 0.5)", // Dark shadow for depth
  },
};

export default theme;
