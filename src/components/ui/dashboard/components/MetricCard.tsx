"use client";

import { Card, CardContent, Typography, Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { ArrowUpward, ArrowDownward } from "@mui/icons-material";

interface MetricCardProps {
  title: string;
  value: string;
  percentage: string;
  color: "primary" | "success" | "info" | "error";
  isPositive?: boolean;
}

export default function MetricCard({
  title,
  value,
  percentage,
  color,
  isPositive = true,
}: MetricCardProps) {
  const theme = useTheme();

  const getColor = () => {
    switch (color) {
      case "primary":
        return theme.palette.custom.blue;
      case "success":
        return theme.palette.custom.green;
      case "info":
        return theme.palette.custom.blue;
      case "error":
        return theme.palette.custom.red;
      default:
        return theme.palette.custom.blue;
    }
  };

  return (
    <Card
      sx={{
        width: 189,
        height: 73,
        backgroundColor: theme.palette.custom.white,
        boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.1)",
      }}
    >
      <CardContent
        sx={{
          p: 1.5,
          "&:last-child": { pb: 1.5 },
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            color: getColor(),
            fontWeight: 700,
            fontSize: "14px",
            lineHeight: 1.2,
            my: 0.5,
          }}
        >
          {value}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography
            variant="body2"
            sx={{
              color: theme.palette.text.primary,
              fontWeight: 500,
              fontSize: "10px",
              lineHeight: 1.2,
            }}
          >
            {title}
          </Typography>

          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: isPositive
                ? theme.palette.custom.green
                : theme.palette.custom.red,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {isPositive ? (
              <ArrowUpward sx={{ fontSize: 8, color: "white" }} />
            ) : (
              <ArrowDownward sx={{ fontSize: 8, color: "white" }} />
            )}
          </Box>
          <Typography
            variant="body2"
            sx={{
              color: isPositive
                ? theme.palette.custom.green
                : theme.palette.custom.red,
              fontWeight: 500,
              fontSize: "10px",
            }}
          >
            {percentage}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
