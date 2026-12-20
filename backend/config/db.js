// ==========================================
// Import Mongoose
// ==========================================

const mongoose = require("mongoose");


// ==========================================
// MongoDB Connection Function
// ==========================================

module.exports = async function connectDB() {

    // Connect to MongoDB using the
    // connection URL stored in .env
    const connection = await mongoose.connect(
        process.env.MONGO_URI
    );


    // Display successful connection
    console.log(
        `MongoDB connected: ${connection.connection.host}/${connection.connection.name}`
    );

};