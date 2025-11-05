import React from "react";
import { Outlet } from "react-router-dom";
import { Box, Container, Paper } from "@mui/material";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

export default function App() {
  const drawerWidth = 240;
  const navbarHeight = 64;

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar (fixed on left) */}
      <Sidebar />

      {/* Main area beside sidebar */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`, // sidebar width
          mt: `${navbarHeight}px`, // navbar height
          p: 2,
          bgcolor: "#f5f5f5",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center", // horizontally center page content
        }}
      >
        {/* Page container */}
        <Container
          maxWidth="md"
          sx={{
            width: "100%",
            mt: 2,
          }}
        >
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 2,
              bgcolor: "#fff",
              textAlign: "center",
              minHeight: "70vh",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Outlet />
          </Paper>
        </Container>
      </Box>

      {/* Navbar fixed on top */}
      <Navbar drawerWidth={drawerWidth} />
    </Box>
  );
}
