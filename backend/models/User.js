// ==========================================
// Import Mongoose
// ==========================================

const mongoose = require("mongoose");


// ==========================================
// User Schema
// ==========================================

const userSchema = new mongoose.Schema(

    {

        // ======================================
        // User Name
        // ======================================

        name: {
            type: String,
            required: true,
            trim: true
        },


        // ======================================
        // User Email
        // ======================================

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },


        // ======================================
        // User Password
        // ======================================

        password: {
            type: String,
            required: true,
            minlength: 6
        }

    },


    // ==========================================
    // Automatic Timestamps
    // ==========================================

    {
        timestamps: true
    }

);


// ==========================================
// Create and Export User Model
// ==========================================

module.exports = mongoose.model(
    "User",
    userSchema
);