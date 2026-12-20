// ==========================================
// Load Environment Variables
// ==========================================

require("dotenv").config();


// ==========================================
// Import Packages
// ==========================================

const express = require("express");
const cors = require("cors");


// ==========================================
// Import Database Connection
// ==========================================

const connectDB = require("./config/db");


// ==========================================
// Import Routes
// ==========================================

const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");


// ==========================================
// Create Express Application
// ==========================================

const app = express();


// ==========================================
// Middleware
// ==========================================


app.use(
    cors({
        origin: "*"
    })
);




// Allow JSON data in request body
app.use(express.json());


// ==========================================
// Health Check Route
// ==========================================

app.get("/api/health", (req, res) => {

    res.json({
        status: "ok",
        database: "expense_tracker"
    });

});


// ==========================================
// API Routes
// ==========================================

// Authentication Routes
app.use(
    "/api/auth",
    authRoutes
);


// Transaction Routes
app.use(
    "/api/transactions",
    transactionRoutes
);


// ==========================================
// Port
// ==========================================

const PORT = process.env.PORT || 5000;


// ==========================================
// Connect MongoDB and Start Server
// ==========================================

connectDB()

    .then(() => {

        app.listen(PORT, () => {

            console.log(
                `API running on http://localhost:${PORT}`
            );

        });

    })

    .catch((error) => {

        console.error(
            "Server startup failed:",
            error
        );

        process.exit(1);

    });