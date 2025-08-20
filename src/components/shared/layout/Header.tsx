"use client";

import { useState } from "react";
import { AppBar, Toolbar, Box, IconButton, Avatar, Modal } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Logo from "../../../../public/icons/logo";
import Notification from "../../../../public/icons/notification";
import Budgets from "../../../../public/icons/budgets";
import Calender from "../../../../public/icons/calender";
import MessageNotification from "../../../../public/icons/messageNotification";
import { BudgetSetupPage } from "@/components/ui/budget/BudgetPage";
import CalendarDropdown from "@/components/ui/calender/Calender";
import ProfileDropdown from "@/components/ui/profile/Profile";

export default function TopHeader() {
  const theme = useTheme();
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleBudgetClick = () => {
    setIsBudgetModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsBudgetModalOpen(false);
  };
  const handleCalendarClick = () => {
    setIsCalendarOpen(true);
  };

  const handleCloseCalendar = () => {
    setIsCalendarOpen(false);
  };
  const handleProfileClick = () => {
    setIsProfileDropdownOpen(true);
  };

  const handleCloseProfileDropdown = () => {
    setIsProfileDropdownOpen(false);
  };
  return (
    <>
      <AppBar
        position="static"
        sx={{
          backgroundColor: theme.palette.custom.backgroundBlack,
          width: "1441px",
          height: "82px",
          boxShadow: "none",
          borderBottom: `1px solid ${theme.palette.custom.black}`,
        }}
      >
        <Toolbar
          sx={{ justifyContent: "space-between", py: 1, height: "100%" }}
        >
          <Box sx={{ left: "78.39px", px: 5 }}>
            <Logo />
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "24px",
              mx: "50px",
            }}
          >
            <IconButton
              sx={{
                color: theme.palette.custom.white,
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                },
              }}
            >
              <Notification />
            </IconButton>

            <IconButton
              onClick={handleBudgetClick}
              sx={{
                color: theme.palette.custom.white,
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                },
              }}
            >
              <Budgets />
            </IconButton>

            <IconButton
              onClick={handleCalendarClick}
              sx={{
                color: theme.palette.custom.white,
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                },
              }}
            >
              <Calender />
            </IconButton>

            <IconButton
              sx={{
                color: theme.palette.custom.white,
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                },
              }}
            >
              <MessageNotification />
            </IconButton>

            <IconButton onClick={handleProfileClick} sx={{ p: 0 }}>
              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  backgroundColor: theme.palette.custom.white,
                  fontSize: "23px",
                  fontWeight: 500,
                  fontFamily: theme.typography.fontFamily,
                  color: theme.palette.custom.black,
                  cursor: "pointer",
                  "&:hover": {
                    opacity: 0.8,
                  },
                }}
              >
                D
              </Avatar>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Modal
        open={isBudgetModalOpen}
        onClose={handleCloseModal}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BudgetSetupPage />
      </Modal>
      <CalendarDropdown isOpen={isCalendarOpen} onClose={handleCloseCalendar} />
      <ProfileDropdown
        isOpen={isProfileDropdownOpen}
        onClose={handleCloseProfileDropdown}
      />
    </>
  );
}
