"use client";

import type React from "react";

import {
  Box,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import Home from "../../../../public/icons/home";
import Listing from "../../../../public/icons/listing";
import Users from "../../../../public/icons/users";
import Request from "../../../../public/icons/request";
import Applications from "../../../../public/icons/applications";
import Search from "../../../../public/icons/search";

export default function NavigationBar() {
  const [activeTab, setActiveTab] = useState(0);
  const [searchValue, setSearchValue] = useState("Mary Jane");

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Box
      sx={{
        width: "1441px",
        backgroundColor: "#f1f5f9",
        borderBottom: "1px solid #e2e8f0",
        px: 3,
        py: 1,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          px:5
        }}
      >
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          sx={{
            "& .MuiTab-root": {
              minHeight: 48,
              textTransform: "none",
              fontWeight: 500,
              fontSize: "0.875rem",
              color: "#64748b",
              display: "flex",
              flexDirection: "row",
              columnGap: "10px",
              "&.Mui-selected": {
                color: "#1e293b",
              },
            },
            "& .MuiTab-root:not(:last-child)": {
              marginRight: "60px",
            },
            "& .MuiTab-iconWrapper": {
              marginRight: "20px",
            },
            "& .MuiTabs-indicator": {
              backgroundColor: "#6366f1",
            },
          }}
        >
          <Tab icon={<Home />} label="Dashboard" iconPosition="start" />
          <Tab icon={<Listing />} label="Listings" iconPosition="start" />
          <Tab icon={<Users />} label="Users" iconPosition="start" />
          <Tab icon={<Request />} label="Request" iconPosition="start" />
          <Tab
            icon={<Applications />}
            label="Applications"
            iconPosition="start"
          />
        </Tabs>

        <TextField
          size="small"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search listings, users here..."
          sx={{
            width: 319,
            mr: 6,
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "white",
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search  />
              </InputAdornment>
            ),
            endAdornment: searchValue && (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={() => setSearchValue("")}
                  sx={{ p: 0.5 }}
                />
              </InputAdornment>
            ),
          }}
        />
      </Box>
    </Box>
  );
}
