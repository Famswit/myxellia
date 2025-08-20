"use client";

import { Box } from "@mui/material";
import OverviewCard from "./OverviewCard";

export default function ListingOverview() {
  const listingsData = [
    { label: "Total", value: "1.8k" },
    { label: "Active", value: "80" },
    { label: "Archived", value: "1k" },
  ];

  const usersData = [
    { label: "Total", value: "20.7k" },
    { label: "Riders", value: "8.5k" },
    { label: "Subscribers", value: "7.5k" },
  ];

  return (
    <Box
      sx={{
        width: "402px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <OverviewCard
        title="Listings Overview"
        items={listingsData}
        viewAllLink="/listings"
      />
      <OverviewCard
        title="Users Overview"
        items={usersData}
        viewAllLink="/users"
      />
    </Box>
  );
}
