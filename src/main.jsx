// Import React and the ReactDOM library to render React components
import React from "react";
import ReactDOM from "react-dom/client";

// Import the main layout component (App)
import App from "./App.jsx";

// Importing routing tools
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Importing all pages 
import Dashboard from "./pages/Dashboard.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Review from "./pages/Review.jsx";
import Contact from "./pages/Contact.jsx";
import Weather from "./pages/Weather.jsx"; 

// Define routes (mapping URLs → components)
const router = createBrowserRouter([
  {
    path: "/",        // Base path
    element: <App />, // This layout wraps all child pages
    children: [
      { path: "/", element: <Dashboard /> },
      { path: "/about", element: <About /> },
      { path: "/services", element: <Services /> },
      { path: "/review", element: <Review /> },
      { path: "/contact", element: <Contact /> },
      { path: "/weather", element: <Weather /> }, // New route for Weather page
    ],
  },
]);

// Rendering the app into index.html root div
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* RouterProvider enables navigation between pages */}
    <RouterProvider router={router} />
  </React.StrictMode>
);
