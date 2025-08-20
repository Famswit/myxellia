"use client"

import { useState } from "react"
import { Box, IconButton, Typography } from "@mui/material"
import { useTheme } from "@mui/material/styles"
import { ChevronLeft, ChevronRight, Close, ArrowBack } from "@mui/icons-material"

interface CalendarDropdownProps {
  isOpen: boolean
  onClose: () => void
}

export default function CalendarDropdown({ isOpen, onClose }: CalendarDropdownProps) {
  const theme = useTheme()
  const [currentDate, setCurrentDate] = useState(new Date())

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const dayNames = ["SUN", "MON", "TUE", "WED", "THURS", "FRI", "SAT"]

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []

    // Previous month's trailing days
    const prevMonth = new Date(year, month - 1, 0)
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        day: prevMonth.getDate() - i,
        isCurrentMonth: false,
        isNextMonth: false,
      })
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        day,
        isCurrentMonth: true,
        isNextMonth: false,
      })
    }

    // Next month's leading days
    const remainingCells = 42 - days.length 
    for (let day = 1; day <= remainingCells; day++) {
      days.push({
        day,
        isCurrentMonth: false,
        isNextMonth: true,
      })
    }

    return days
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const days = getDaysInMonth(currentDate)
  const currentMonth = monthNames[currentDate.getMonth()]
  const currentYear = currentDate.getFullYear()

  if (!isOpen) return null

  return (
    <Box
      sx={{
        position: "fixed",
        top: "82px",
        right:28,
        width: "400px",
        height: "800px",
        backgroundColor: theme.palette.custom.backgroundBlack,
        zIndex: 1300,
        borderLeft: `1px solid ${theme.palette.custom.black}`,
        color: theme.palette.custom.white,
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          p: 2,
          borderBottom: `1px solid rgba(255, 255, 255, 0.1)`,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton onClick={onClose} sx={{ color: theme.palette.custom.white, p: 0.5 }}>
            <ArrowBack />
          </IconButton>
          <Typography
            variant="h6"
            sx={{
              fontFamily: theme.typography.fontFamily,
              fontWeight: 500,
              fontSize: "20px",
            }}
          >
            Calendar
          </Typography>
        </Box>
        <IconButton onClick={onClose} sx={{ color: theme.palette.custom.white, p: 0.5 }}>
          <Close />
        </IconButton>
      </Box>

      {/* Month Navigation */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          p: 2,
        }}
      >
        <IconButton onClick={() => navigateMonth("prev")} sx={{ color: theme.palette.custom.white }}>
          <ChevronLeft />
        </IconButton>
        <Typography
          variant="h6"
          sx={{
            fontFamily: theme.typography.fontFamily,
            fontWeight: 500,
            fontSize: "20px",
          }}
        >
          {currentMonth} {currentYear}
        </Typography>
        <IconButton onClick={() => navigateMonth("next")} sx={{ color: theme.palette.custom.white }}>
          <ChevronRight />
        </IconButton>
      </Box>

      {/* Calendar Grid */}
      <Box sx={{ px: 2 }}>
        {/* Day Headers */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: 1,
            mb: 1,
          }}
        >
          {dayNames.map((day) => (
            <Box
              key={day}
              sx={{
                textAlign: "center",
                py: 1,
                fontSize: "12px",
                fontWeight: 500,
                color: "rgba(255, 255, 255, 0.7)",
              }}
            >
              {day}
            </Box>
          ))}
        </Box>

        {/* Calendar Days */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: 1,
          }}
        >
          {days.map((dayObj, index) => (
            <Box
              key={index}
              sx={{
                height: "60px",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "flex-start",
                p: 1,
                cursor: "pointer",
                borderRadius: "4px",
                backgroundColor: dayObj.day === 16 && dayObj.isCurrentMonth ? theme.palette.custom.blue : "transparent",
                color: dayObj.isCurrentMonth ? theme.palette.custom.white : "rgba(255, 255, 255, 0.5)",
                fontSize: "14px",
                fontWeight: dayObj.isCurrentMonth ? 500 : 400,
                "&:hover": {
                  backgroundColor: dayObj.isCurrentMonth ? "rgba(255, 255, 255, 0.1)" : "transparent",
                },
              }}
            >
              {dayObj.isNextMonth && dayObj.day === 1 ? "DEC 1" : dayObj.day}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
