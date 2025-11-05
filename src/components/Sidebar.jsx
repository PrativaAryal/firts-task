import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InfoIcon from "@mui/icons-material/Info";
import BuildIcon from "@mui/icons-material/Build";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import RateReviewIcon from "@mui/icons-material/RateReview";
import { Link as RouterLink, useLocation } from "react-router-dom";

const drawerWidth = 240;

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { text: "About", icon: <InfoIcon />, path: "/about" },
    { text: "Services", icon: <BuildIcon />, path: "/services" },
    { text: "Review", icon: <RateReviewIcon />, path: "/review" },
    { text: "Contact", icon: <ContactMailIcon />, path: "/contact" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#fff",
          borderRight: "1px solid #e0e0e0",
        },
      }}
    >
      {/* Logo Section */}
      <Box
        sx={{
          p: 3,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#1976d2",
        }}
      >
        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ color: "#fff", letterSpacing: "0.5px" }}
        >
          FIRST-TASK
        </Typography>
      </Box>

      <Divider />

      {/* Menu Section */}
      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={RouterLink}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              color: location.pathname === item.path ? "#1976d2" : "#333",
              backgroundColor:
                location.pathname === item.path ? "rgba(25, 118, 210, 0.1)" : "transparent",
              "&:hover": {
                backgroundColor: "rgba(25, 118, 210, 0.08)",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: location.pathname === item.path ? "#1976d2" : "#666",
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
