import React from "react";
import { Typography } from "@mui/material";

export default function About() {
  return (
    <>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        About Page
      </Typography>

      <Typography color="text.secondary">
        This project demonstrates a simple React dashboard with breadcrumbs.
      </Typography>
    </>
  );
}
