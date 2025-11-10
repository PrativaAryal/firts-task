import React, { useState } from "react";
import axios from "axios";

// MUI components for layout & styling
import {
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

// TanStack (React Table) imports
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";

export default function Weather() {
  // States for city input, weather data, error, and sorting
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [sorting, setSorting] = useState([]); // for sorting columns

  // Function to fetch weather data from RapidAPI
  const getWeather = async () => {
    try {
      setError(""); // clear any previous error
      setWeather(null); // clear previous weather

      const options = {
        method: "GET",
        url: "https://weatherbit-v1-mashape.p.rapidapi.com/current",
        params: { city: city },
        headers: {
          "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY, // from .env
          "X-RapidAPI-Host": "weatherbit-v1-mashape.p.rapidapi.com",
        },
      };

      const response = await axios.request(options);
      setWeather(response.data.data[0]); // store first weather object
    } catch (err) {
      console.error(err);
      setError("City not found or API error");
    }
  };

  // Convert weather object into rows for table
  const rows =
    weather &&
    Object.entries(weather)
      .slice(0, 10) // only first 10 properties for 10 columns
      .map(([key, value]) => ({
        property: key,
        value: typeof value === "object" ? JSON.stringify(value) : value,
      }));

  // Define columns using TanStack column helper
  const columnHelper = createColumnHelper();
  const columns = [
    columnHelper.accessor("property", {
      header: "Property",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("value", {
      header: "Value",
      cell: (info) => info.getValue(),
    }),
  ];

  // Create table instance with sorting enabled
  const table = useReactTable({
    data: rows || [],
    columns,
    state: { sorting },
    onSortingChange: setSorting, // update sorting state
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(), // enable sorting
  });

  // Function to handle Enter key press on input
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      getWeather();
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {/* City input */}
      <TextField
        label="Enter city"
        variant="outlined"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyUp={handleKeyPress} // trigger search on Enter
      />

      {/* Button to fetch weather */}
      <Button variant="contained" onClick={getWeather}>
        Get Weather
      </Button>

      {/* Show error if any */}
      {error && (
        <Typography color="error" sx={{ mt: 1 }}>
          {error}
        </Typography>
      )}

      {/* Table for weather data */}
      {weather && (
        <Paper sx={{ mt: 3, overflowX: "auto" }}>
          <Typography variant="h6" sx={{ mb: 2, p: 2 }}>
            Weather Data for {weather.city_name}, {weather.country_code}
          </Typography>

          <Table>
            {/* Table Header */}
            <TableHead>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableCell
                      key={header.id}
                      sx={{
                        fontWeight: "bold",
                        backgroundColor: "#f0f0f0",
                        cursor: "pointer",
                      }}
                      onClick={header.column.getToggleSortingHandler()} // click header to sort
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {{
                        asc: " 🔼",
                        desc: " 🔽",
                      }[header.column.getIsSorted()] ?? null}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableHead>

            {/* Table Body */}
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
    </Box>
  );
}
