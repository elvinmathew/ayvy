import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

// Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";

// Bootstrap Icons
import "bootstrap-icons/font/bootstrap-icons.css";

// Custom CSS
import "./index.css";

// Main App Component
import App from "./App.jsx";


// Get root element from index.html
const root = ReactDOM.createRoot(
    document.getElementById("root")
);


// Render React Application
root.render(

    <BrowserRouter>

        <App />

    </BrowserRouter>

);