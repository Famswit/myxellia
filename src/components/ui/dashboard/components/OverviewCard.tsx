"use client";

import { Card, CardContent, Typography, Box, Button } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import ListingOverview from "../../../../../public/icons/listingOverview";
import UserOverview from "../../../../../public/icons/userOverview";

interface OverviewItem {
  label: string;
  value: string;
}

interface OverviewCardProps {
  title: string;
  items: OverviewItem[];
  viewAllLink?: string;
}

export default function OverviewCard({
  title,
  items,
  viewAllLink,
}: OverviewCardProps) {
  const theme = useTheme();

  const getIcon = () => {
    if (title.includes("Listings")) {
      return <ListingOverview />;
    }
    if (title.includes("Users")) {
      return <UserOverview />;
    }
    return null;
  };

  return (
    <Card sx={{ height: "fit-content" }}>
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {getIcon()}
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: theme.palette.text.primary }}
            >
              {title}
            </Typography>
          </Box>
          {viewAllLink && (
            <Button
              endIcon={<ArrowForward />}
              sx={{
                textTransform: "none",
                color: theme.palette.primary.main,
                fontSize: "0.875rem",
                fontWeight: 500,
                "&:hover": {
                  backgroundColor: theme.palette.action.hover,
                },
              }}
            >
              View all
            </Button>
          )}
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          {items.map((item, index) => (
            <Box key={index} sx={{ textAlign: "center" }}>
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.text.primary,
                  mb: 1,
                  fontWeight: 500,
                }}
              >
                {item.label}
              </Typography>
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: theme.palette.text.primary }}
              >
                {item.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
