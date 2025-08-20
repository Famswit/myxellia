import { createTheme } from "@mui/material/styles"

export const theme = createTheme({
  palette: {
    primary: {
      main: "#4545FE", 
    },
    secondary: {
      main: "#12B76A", 
    },
    error: {
      main: "#F04438", 
    },
    background: {
      default: "#fff", 
      paper: "#ffffff",
    },
    text: {
      primary: "#000000", 
      secondary: "#4545FE", 
    },
    action: {
      hover: "#F5F5F5", 
    },
    custom: {
      black: "#000000",
      blue: "#4545FE",
      green: "#12B76A",
      red: "#F04438",
      white: "#ffffff",
      backgroundBlack: "#191919", 
    },
  },
  typography: {
    fontFamily: '"Euclid Circular B", "Helvetica", "Arial", sans-serif',
    fontSize: 14, 
    h1: {
      fontSize: "24px",
      fontWeight: 600,
    },
    h2: {
      fontSize: "20px",
      fontWeight: 600,
    },
    h3: {
      fontSize: "16px",
      fontWeight: 600,
    },
    body1: {
      fontSize: "14px",
      fontWeight: 400,
    },
    body2: {
      fontSize: "12px",
      fontWeight: 400,
    },
    caption: {
      fontSize: "12px",
      fontWeight: 400,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: "none",
          fontWeight: 500,
        },
      },
    },
  },
})

declare module "@mui/material/styles" {
  interface Palette {
    custom: {
      black: string
      blue: string
      green: string
      red: string
      white: string
      backgroundBlack: string
    }
  }

  interface PaletteOptions {
    custom?: {
      black?: string
      blue?: string
      green?: string
      red?: string
      white?: string
      backgroundBlack?: string
    }
  }
}
