// Importing React (needed to write JSX)
import React from "react";

// Importing Material-UI components for layout and styling
import {
  Drawer, // the left-side panel that stays fixed
  List, ListItemButton, ListItemIcon, ListItemText, // for sidebar menu items
  Box, Typography, Divider, // for logo and layout styling
} from "@mui/material";

// Importing Material-UI icons for each sidebar item
import DashboardIcon from "@mui/icons-material/Dashboard";
import InfoIcon from "@mui/icons-material/Info";
import BuildIcon from "@mui/icons-material/Build";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import RateReviewIcon from "@mui/icons-material/RateReview";
import CloudIcon from "@mui/icons-material/Cloud"; // for the Weather menu

// Importing Router helpers
// RouterLink lets us navigate between pages without reloading
// useLocation gives current path (e.g. "/about") to highlight active menu
import { Link as RouterLink, useLocation } from "react-router-dom";

const drawerWidth = 240; // sidebar width in pixels

export default function Sidebar() {
  const location = useLocation(); // gets current route path

  // Array of objects that define each menu item
  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { text: "About", icon: <InfoIcon />, path: "/about" },
    { text: "Services", icon: <BuildIcon />, path: "/services" },
    { text: "Review", icon: <RateReviewIcon />, path: "/review" },
    { text: "Contact", icon: <ContactMailIcon />, path: "/contact" },
    { text: "Weather", icon: <CloudIcon />, path: "/weather" }, // weather page
  ];

  return (
    <Drawer
      variant="permanent" // fixed sidebar (doesn’t close)
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#fff",
          borderRight: "1px solid #e0e0e0", // light border to separate sidebar
        },
      }}
    >
      {/* Logo Section */}
      <Box
        sx={{
          p: 3, // padding inside the box
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#1976d2", // blue background
        }}
      >
        <Typography variant="h6" fontWeight="bold" sx={{ color: "#fff" }}>
          FIRST-TASK
        </Typography>
      </Box>

      <Divider /> {/* thin separating line */}

      {/* Sidebar Menu Section */}
      <List>
        {/* Loop through all menu items */}
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={RouterLink} // makes button a link
            to={item.path} // target path
            selected={location.pathname === item.path} // highlight if current page
            sx={{
              color: location.pathname === item.path ? "#1976d2" : "#333",
              backgroundColor:
                location.pathname === item.path
                  ? "rgba(25,118,210,0.1)" // light blue background for active
                  : "transparent",
              "&:hover": { backgroundColor: "rgba(25,118,210,0.08)" },
            }}
          >
            {/* Icon section */}
            <ListItemIcon
              sx={{
                color: location.pathname === item.path ? "#1976d2" : "#666",
              }}
            >
              {item.icon}
            </ListItemIcon>

            {/* Menu text */}
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
