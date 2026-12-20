// ==========================================
// Import Mongoose
// ==========================================

const mongoose = require("mongoose");


// ==========================================
// Transaction Schema
// ==========================================

const transactionSchema = new mongoose.Schema(

    {

        // ======================================
        // User
        // ======================================

        // Connect each transaction with a user
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },


        // ======================================
        // Transaction Type
        // ======================================

        type: {
            type: String,
            enum: ["income", "expense"],
            required: true
        },


        // ======================================
        // Category
        // ======================================

        category: {
            type: String,
            required: true,
            trim: true
        },


        // ======================================
        // Amount
        // ======================================

        amount: {
            type: Number,
            required: true,
            min: 0.01
        },


        // ======================================
        // Description
        // ======================================

        description: {
            type: String,
            trim: true,
            default: ""
        },


        // ======================================
        // Transaction Date
        // ======================================

        date: {
            type: Date,
            required: true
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
// Create and Export Transaction Model
// ==========================================

module.exports = mongoose.model(
    "Transaction",
    transactionSchema
);