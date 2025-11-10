
import React from "react";

// Importing routing placeholder (to show child routes inside layout)
import { Outlet } from "react-router-dom";

// Importing Material UI components for structure
import { Box, Container, Paper } from "@mui/material";

// Importing custom components
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

export default function App() {
  // Constant layout sizes
  const drawerWidth = 240; // width of sidebar
  const navbarHeight = 64; // height of top navbar

  return (
    // Outer Box acts like a container holding sidebar + main area
    <Box sx={{ display: "flex" }}>
      
      {/* Sidebar stays fixed on the left */}
      <Sidebar />

      {/* Main content area (everything right of the sidebar) */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,                     // fills remaining horizontal space
          ml: `${drawerWidth}px`,          // push content right by sidebar width
          mt: `${navbarHeight}px`,         // push down by navbar height
          p: 2,                            // padding around
          bgcolor: "#f5f5f5",              
          minHeight: "100vh",              // full screen height
          display: "flex",
          justifyContent: "center",        // center horizontally
        }}
      >
        {/* Container centers page content and limits width */}
        <Container
          maxWidth="md"
          sx={{
            width: "100%",
            mt: 2,
          }}
        >
          {/* Paper gives white box look to page content */}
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
            {/* Outlet: where child page is displayed */}
            <Outlet />
          </Paper>
        </Container>
      </Box>

      {/* Navbar stays fixed on top */}
      <Navbar drawerWidth={drawerWidth} />
    </Box>
  );
}
