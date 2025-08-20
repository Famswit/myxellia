"use client";

import type React from "react";
import { Box, IconButton } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import FooterIcon from "../../../../public/icons/footer";

interface FooterProps {
  onClick?: () => void;
  icon?: React.ReactNode;
}

const Footer: React.FC<FooterProps> = ({ onClick, icon = <FooterIcon /> }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: theme.spacing(2),
      }}
    >
      <IconButton
        onClick={onClick}
        sx={{
          width: "57.6px",
          height: "57.6px",
          backgroundColor: theme.palette.custom.backgroundBlack,
          borderRadius: "50%",
          "&:hover": {
            backgroundColor: theme.palette.custom.backgroundBlack,
            opacity: 0.8,
          },
          "&:focus": {
            outline: "none",
          },
        }}
      >
        {icon}
      </IconButton>
    </Box>
  );
};

export default Footer;
