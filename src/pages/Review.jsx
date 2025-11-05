import React from "react";
import { Typography } from "@mui/material";

export default function Review() {
  return (
    <>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Review Page
      </Typography>
      <Typography color="text.secondary">
        Can display user reviews or feedback about your project.
      </Typography>
    </>
  );
}
