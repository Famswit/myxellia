"use client";
import { Box, Container, useTheme, Typography } from "@mui/material";
import React from "react";
import SalesChart from "./components/SalesChart";
import ListingOverview from "./components/ListingOverview";
import PropertyCard from "./components/PropertyCard";
import { propertyData } from "@/data/propertyData";
import Footer from "@/components/shared/layout/Footer";

const DashboardContent = () => {
  const theme = useTheme();
  return (
    <Container
      maxWidth="xl"
      sx={{
        width: "1441px",
        py: 5,
        px: 10,
        backgroundColor: theme.palette.custom.white,
      }}
    >
      <Typography
        variant="h4"
        sx={{px: 5, mb: 3, fontWeight: 600, color: "#1e293b" }}
      >
        Welcome, Ahmed
      </Typography>

      <Box
        sx={{ width: "1441px", height: "325px", display: "flex", gap: "20px", px: 5 }}
      >
        <SalesChart />
        <ListingOverview />
      </Box>
      <Box
        sx={{
          mt: "30px",
          width: "1441px",
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
          px: 5,
        }}
      >
        {propertyData.map((property, index) => (
          <PropertyCard key={index} {...property} />
        ))}
      </Box>

      <Box
        sx={{
          position: "absolute",
          bottom: 150,
          right: 110,
          transform: "translate(28.8px, 28.8px)",
        }}
      >
        <Footer />
      </Box>
    </Container>
  );
};

export default DashboardContent;
