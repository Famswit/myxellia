"use client";

import type React from "react";
import { Box, Typography, useTheme } from "@mui/material";

interface BudgetFeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const BudgetFeatureCard: React.FC<BudgetFeatureCardProps> = ({
  icon,
  title,
  description,
}) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        gap: 2,
        mb: 4,
      }}
    >
      <Box
        sx={{
          minWidth: 48,
          height: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: theme.palette.text.secondary,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            fontSize: "20px",
            color: theme.palette.text.primary,
            mb: 1,
            lineHeight: 1,
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            fontSize: "16px",
            color: theme.palette.text.primary,
            lineHeight: 1.5,
          }}
        >
          {description}
        </Typography>
      </Box>
    </Box>
  );
};
