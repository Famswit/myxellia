"use client"

import { Box, Typography, Avatar } from "@mui/material"
import { useTheme } from "@mui/material/styles"
import { Groups, ContactPhone, Lock, Security, Logout } from "@mui/icons-material"

interface AvatarDropdownProps {
  isOpen: boolean
  onClose: () => void
}

export default function ProfileDropdown({ isOpen, onClose }: AvatarDropdownProps) {
  const theme = useTheme()

  if (!isOpen) return null

  const menuItems = [
    { icon: <Groups />, text: "Teams", color: theme.palette.custom.black },
    { icon: <ContactPhone />, text: "Contact Persons", color: theme.palette.custom.black },
    { icon: <Lock />, text: "Change password", color: theme.palette.custom.black },
    { icon: <Security />, text: "2 - Factor Authentication", color: theme.palette.custom.black },
    { icon: <Logout />, text: "Logout", color: theme.palette.custom.red },
  ]

  return (
    <>
      {/* Backdrop */}
      <Box
        onClick={onClose}
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1200,
        }}
      />

      {/* Dropdown */}
      <Box
        sx={{
          position: "fixed",
          top: "90px", 
          right: "50px", 
          width: "320px",
          backgroundColor: theme.palette.custom.white,
          borderRadius: "12px",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.15)",
          zIndex: 1300,
          overflow: "hidden",
        }}
      >
        {/* User Profile Section */}
        <Box
          sx={{
            p: 3,
            backgroundColor: "#F5F5F5",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Avatar
            sx={{
              width: 56,
              height: 56,
              backgroundColor: "#4A7C59",
              fontSize: "24px",
              fontWeight: 600,
              color: theme.palette.custom.white,
            }}
          >
            D
          </Avatar>
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontFamily: theme.typography.fontFamily,
                fontSize: "20px",
                fontWeight: 600,
                color: theme.palette.custom.black,
                mb: 0.5,
              }}
            >
              Dylan Frank
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontFamily: theme.typography.fontFamily,
                fontSize: "14px",
                color: "#666666",
              }}
            >
              dylan96@mail.com
            </Typography>
          </Box>
        </Box>

        {/* Menu Items */}
        <Box sx={{ p: 0 }}>
          {menuItems.map((item, index) => (
            <Box
              key={index}
              component="button"
              sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                py: 2,
                px: 3,
                border: "none",
                backgroundColor: "transparent",
                cursor: "pointer",
                "&:hover": {
                  backgroundColor: '#F5F5F5',
                },
                borderBottom: index < menuItems.length - 1 ? "1px solid #E5E5E5" : "none",
              }}
            >
              <Box
                sx={{
                  minWidth: "40px",
                  color: item.color,
                  display: "flex",
                  alignItems: "center",
                  mr: 2,
                }}
              >
                {item.icon}
              </Box>
              <Typography
                sx={{
                  fontFamily: theme.typography.fontFamily,
                  fontSize: "16px",
                  fontWeight: 500,
                  color: item.color,
                  textAlign: "left",
                }}
              >
                {item.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </>
  )
}
