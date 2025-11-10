// Import React ( for JSX syntax)
import React from "react";

// Import Material UI components for layout and design
import {
  AppBar,        // Top navigation bar
  Toolbar,       // Container for items inside AppBar (spacing)
  Breadcrumbs,   // Shows page navigation trail 
  Link,          // Clickable link text
  Typography,    // Used for all text with Material UI styling
  Box,           // Flexible layout container (used for alignment and spacing)
} from "@mui/material";

// Import an arrow icon (used as separator in breadcrumb)
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

// Import tools from React Router
// RouterLink: allows navigate between routes without reloading the page
// useLocation: gives info about the current URL 
import { Link as RouterLink, useLocation } from "react-router-dom";

// main Navbar component that accepts a prop called drawerWidth
// (this width is used so the navbar does not overlap with the sidebar)
export default function Navbar({ drawerWidth }) {
  // Get the current URL path, like "/", "/about", "/contact", etc.
  const location = useLocation();

  // Split the URL path into parts, e.g., "/about/team" → ["about", "team"]
  const pathParts = location.pathname.split("/").filter(Boolean);

  return (
    // main AppBar
    <AppBar
      position="fixed" // Keeps navbar fixed at the top even when scrolling
      elevation={0}    // Removes shadow (flat look)
      sx={{
        // Style overrides using MUI's sx prop
        width: `calc(100% - ${drawerWidth}px)`, // Full width minus sidebar width
        ml: `${drawerWidth}px`, // Margin-left equal to sidebar width (to avoid overlap)
        backgroundColor: "#fff", // White background
        color: "#333",           // Dark text color
        boxShadow: "0 1px 4px rgba(0,0,0,0.1)", // Small soft shadow
      }}
    >
      {/* Toolbar helps align breadcrumb inside navbar */}
      <Toolbar sx={{ justifyContent: "flex-start" }}>
        <Breadcrumbs
          aria-label="breadcrumb"
          separator={<NavigateNextIcon fontSize="small" />} // Arrow icon between links
          sx={{ color: "#333" }}
        >
          {/* First breadcrumb link always leads back to home */}
          <Link
            component={RouterLink} // Makes this MUI link behave like a React Router link
            underline="hover"
            color="inherit"
            to="/" // Clicking it will navigate to "/"
            sx={{ fontWeight: 500 }}
          >
            FIRST-TASK
          </Link>

          {/* Conditional rendering */}
          {pathParts.length === 0 ? (
            // Home page → show only “Dashboard”
            <Typography color="text.primary" fontWeight={600}>
              Dashboard
            </Typography>
          ) : (
            // Map over each part of the path and make them breadcrumbs
            pathParts.map((part, index) => {
              // Build full route up to current breadcrumb part
              const route = "/" + pathParts.slice(0, index + 1).join("/");

              // Check if this is the last breadcrumb (active page)
              const isLast = index === pathParts.length - 1;

              // Return either plain text or a clickable link 
              return isLast ? (
                <Typography key={route} color="text.primary" fontWeight={600}>
                  {/* Capitalize first letter of each path name */}
                  {part.charAt(0).toUpperCase() + part.slice(1)}
                </Typography>
              ) : (
                <Link
                  key={route}
                  component={RouterLink} // Make intermediate breadcrumb clickable
                  underline="hover"
                  color="inherit"
                  to={route} // Navigates to this intermediate route
                >
                  {part.charAt(0).toUpperCase() + part.slice(1)}
                </Link>
              );
            })
          )}
        </Breadcrumbs>
      </Toolbar>
    </AppBar>
  );
}
