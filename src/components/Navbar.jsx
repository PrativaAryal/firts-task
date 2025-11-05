import React from "react";
import {
  AppBar,
  Toolbar,
  Breadcrumbs,
  Link,
  Typography,
  Box,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { Link as RouterLink, useLocation } from "react-router-dom";

export default function Navbar({ drawerWidth }) {
  const location = useLocation();
  const pathParts = location.pathname.split("/").filter(Boolean);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        backgroundColor: "#fff",
        color: "#333",
        boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar sx={{ justifyContent: "flex-start" }}>
        <Breadcrumbs
          aria-label="breadcrumb"
          separator={<NavigateNextIcon fontSize="small" />}
          sx={{ color: "#333" }}
        >
          <Link
            component={RouterLink}
            underline="hover"
            color="inherit"
            to="/"
            sx={{ fontWeight: 500 }}
          >
            FIRST-TASK
          </Link>

          {pathParts.length === 0 ? (
            <Typography color="text.primary" fontWeight={600}>
              Dashboard
            </Typography>
          ) : (
            pathParts.map((part, index) => {
              const route = "/" + pathParts.slice(0, index + 1).join("/");
              const isLast = index === pathParts.length - 1;
              return isLast ? (
                <Typography key={route} color="text.primary" fontWeight={600}>
                  {part.charAt(0).toUpperCase() + part.slice(1)}
                </Typography>
              ) : (
                <Link
                  key={route}
                  component={RouterLink}
                  underline="hover"
                  color="inherit"
                  to={route}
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