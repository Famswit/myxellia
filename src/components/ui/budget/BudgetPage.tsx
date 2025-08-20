"use client";

import type React from "react";
import { Box, Button, useTheme } from "@mui/material";
import AnnualBudget from "../../../../public/icons/annualBudget";
import TrendingBudget from "../../../../public/icons/trendingBudget";
import Barchat from "../../../../public/icons/barchat";
import BudgetHero from "../../../../public/icons/budgetHero";
import { BudgetFeatureCard } from "./BudgetCard";

export const BudgetSetupPage: React.FC = () => {
  const theme = useTheme();

  const features = [
    {
      icon: <AnnualBudget />,
      title: "Set up annual budgets by account category",
      description:
        "Allocate funds across income and expense lines with full visibility.",
    },
    {
      icon: <TrendingBudget />,
      title: "Track actuals vs budget in real time",
      description:
        "See how your community is performing against plan, month by month.",
    },
    {
      icon: <Barchat />,
      title: "Adjust figures and forecast with ease",
      description:
        "Edit amounts, apply percentage changes, or roll forward last year's data—all in one place.",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "518px",
        height: "672px",
        overflow: "hidden",
        mt: 10,
      }}
    >
      {/* Hero Section */}
      <Box
        sx={{
          width: "518px",
          height: "213px",
          background: "linear-gradient(135deg, #0C2841 0%, #0C2841 100%)",

          display: "flex",
          justifyContent: "center",
          borderTopLeftRadius: "15px",
          borderTopRightRadius: "15px",
          position: "relative",
        }}
      >
        <Box
          sx={{
            width: "468px",
            height: "213px",
            backgroundImage: "url('/images/overlay.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            borderRadius: "15px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            my: 4,
          }}
        >
          <BudgetHero />
        </Box>
      </Box>

      {/* Content Section */}
      <Box
        sx={{
          width: "518px",
          height: "459px",
          backgroundColor: theme.palette.background.paper,
          px: 4,
          py: 3,
          overflow: "hidden",
          borderBottomLeftRadius: "15px",
          borderBottomRightRadius: "15px",
          zIndex: 1,
        }}
      >
        {features.map((feature, index) => (
          <BudgetFeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}

        {/* Create Budget Button */}
        <Button
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: theme.palette.custom.backgroundBlack,
            color: "white",
            py: 2,
            fontSize: "18px",
            fontWeight: 600,
            borderRadius: "50px",
            textTransform: "none",
            "&:hover": {
              backgroundColor: theme.palette.text.secondary,
            },
          }}
        >
          Create Budget
        </Button>
      </Box>
    </Box>
  );
};
