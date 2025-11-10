
import React from "react";

// Import Material UI Typography for text display
import { Typography } from "@mui/material";

// Dashboard component (shown at "/" route)
export default function Dashboard() {
  return (
    <>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Dashboard
      </Typography>

      <Typography color="text.secondary">
        Welcome to FIRST-TASK dashboard.
      </Typography>
    </>
  );
}
