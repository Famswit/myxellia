import TopHeader from "@/components/shared/layout/Header";
import NavigationBar from "@/components/shared/layout/Navbar";
import DashboardContent from "@/components/ui/dashboard/DashboardContent";
import { Box } from "@mui/material";

export default function Home() {
  return (
    <Box
    sx={{
      minHeight: "100vh",
      backgroundColor: "#000",
      display: "flex",
      flexDirection: "column",
      alignItems: "center", // ✅ centers horizontally
    }}
  >
    <TopHeader />
    <NavigationBar />
    <DashboardContent />
  </Box>
  
  );
}
