"use client";

import { Box } from "@mui/material";
import MetricCard from "./MetricCard";

export default function SaleRevenueCard() {
  const metricsData = [
    {
      title: "Total Inflow",
      value: "₦120,000,000.00",
      percentage: "2.5%",
      color: "primary" as const,
    },
    {
      title: "MRR",
      value: "₦50,000,000.00",
      percentage: "2.5%",
      color: "success" as const,
    },
    {
      title: "Commission Revenue",
      value: "₦200,000,000.00",
      percentage: "0.5%",
      color: "info" as const,
    },
    {
      title: "GMV",
      value: "₦100,000,000.00",
      percentage: "0.5%",
      color: "error" as const,
      isPositive: false,
    },
  ];

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          "& > *": {
            flex: "1 1 calc(50% - 8px)",
            minWidth: "100px",
          },
        }}
      >
        {metricsData.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </Box>
    </Box>
  );
}
