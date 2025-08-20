"use client";

import { Card, CardContent, Typography, Box, Button } from "@mui/material";
import { BarChart } from "@mui/x-charts/BarChart";
import { useState } from "react";
import { useTheme } from "@mui/material/styles";
import SaleRevenueCard from "./SalesRevenueCard";

export default function SalesChart() {
  const [timeRange, setTimeRange] = useState("1 Year");
  const theme = useTheme();

  const chartData = [
    { month: "Jan", blue: 15, red: 8, green: 25, purple: 12 },
    { month: "Feb", blue: 35, red: 12, green: 28, purple: 18 },
    { month: "Mar", blue: 25, red: 15, green: 22, purple: 14 },
    { month: "Apr", blue: 20, red: 10, green: 30, purple: 16 },
    { month: "May", blue: 45, red: 20, green: 35, purple: 25 },
    { month: "Jun", blue: 40, red: 18, green: 32, purple: 22 },
    { month: "Jul", blue: 30, red: 14, green: 28, purple: 18 },
    { month: "Aug", blue: 25, red: 16, green: 26, purple: 20 },
    { month: "Sep", blue: 35, red: 22, green: 30, purple: 24 },
  ];

  return (
    <Card sx={{ height: "325px", width: "857px" }}>
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            mb: 2,
          }}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 0.5,
                color: theme.palette.text.primary,
              }}
            >
              Sales Overview
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.primary }}
            >
              Showing overview Jan 2022 - Sep 2022
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              alignItems: "center",
            }}
          >
            <Button
              variant="outlined"
              size="small"
              sx={{
                width: "177px",
                height: "46px",
                borderRadius: 3,
                textTransform: "none",
                borderColor: theme.palette.action.hover,
                color: theme.palette.text.primary,
                "&:hover": {
                  backgroundColor: theme.palette.action.hover,
                },
              }}
            >
              View Transactions
            </Button>
            <Box sx={{ display: "flex", gap: 1 }}>
              {["1 Week", "1 Month", "1 Year"].map((period) => (
                <Typography
                  key={period}
                  onClick={() => setTimeRange(period)}
                  sx={{
                    cursor: "pointer",
                    padding: "8px 16px",
                    borderRadius: 2,
                    fontSize: theme.typography.body1.fontSize,
                    color: theme.palette.text.primary,
                    backgroundColor:
                      timeRange === period
                        ? theme.palette.action.hover
                        : "transparent",
                    "&:hover": {
                      backgroundColor: theme.palette.action.hover,
                    },
                    transition: "background-color 0.2s ease",
                  }}
                >
                  {period}
                </Typography>
              ))}
            </Box>
          </Box>
        </Box>

        <Box sx={{ display: "flex", height: "100%", width: "100%" }}>
          <BarChart
            dataset={chartData}
            xAxis={[{ scaleType: "band", dataKey: "month" }]}
            series={[
              { dataKey: "blue", color: theme.palette.custom.blue },
              { dataKey: "red", color: theme.palette.custom.red },
              { dataKey: "green", color: theme.palette.custom.green },
              { dataKey: "purple", color: "#8b5cf6" },
            ]}
            height={200}
          />
          <Box sx={{ width: "40%" }}>
            <SaleRevenueCard />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
