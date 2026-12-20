// ==========================================
// Import Mongoose & Transaction Model
// ==========================================

const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");


// ==========================================
// Input Sanitization Helper (Unit 5)
// ==========================================

const escapeRegex = (text) => {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};


// ==========================================
// AGGREGATION - Get Summary Totals (Unit 3)
// ==========================================

exports.summary = async (req, res) => {
    try {
        const totals = await Transaction.aggregate([
            // Stage 1: Filter by logged-in user
            {
                $match: {
                    user: new mongoose.Types.ObjectId(req.user.id)
                }
            },
            // Stage 2: Group by type ("income" / "expense") and sum amounts
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" }
                }
            }
        ]);

        let income = 0;
        let expense = 0;

        totals.forEach((item) => {
            if (item._id === "income") income = item.total;
            if (item._id === "expense") expense = item.total;
        });

        return res.json({
            income,
            expense,
            balance: income - expense
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// ==========================================
// READ - Get All Transactions with Pagination (Unit 3)
// ==========================================

exports.list = async (req, res) => {
    try {
        const {
            q = "",
            type = "all",
            page = 1,
            limit = 5
        } = req.query;

        const filter = {
            user: req.user.id
        };

        if (type !== "all") {
            filter.type = type;
        }

        // Sanitize search input before building regex
        if (q.trim()) {
            const safeQuery = escapeRegex(q.trim());
            filter.$or = [
                { category: { $regex: safeQuery, $options: "i" } },
                { description: { $regex: safeQuery, $options: "i" } }
            ];
        }

        const pageNumber = Math.max(1, parseInt(page, 10) || 1);
        const pageSize = Math.max(1, parseInt(limit, 10) || 5);
        const skip = (pageNumber - 1) * pageSize;

        const [transactions, total] = await Promise.all([
            Transaction.find(filter)
                .sort({ date: -1, createdAt: -1 })
                .skip(skip)
                .limit(pageSize),
            Transaction.countDocuments(filter)
        ]);

        return res.json({
            transactions,
            page: pageNumber,
            totalPages: Math.ceil(total / pageSize) || 1,
            total
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


// ==========================================
// READ - Get One Transaction
// ==========================================

exports.one = async (req, res) => {
    try {
        const transaction = await Transaction.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        return res.json(transaction);
    } catch (error) {
        return res.status(400).json({
            message: "Invalid transaction"
        });
    }
};


// ==========================================
// CREATE - Add New Transaction
// ==========================================

exports.create = async (req, res) => {
    try {
        const { type, category, amount, description, date } = req.body;

        const transaction = await Transaction.create({
            user: req.user.id,
            type,
            category,
            amount,
            description,
            date
        });

        return res.status(201).json(transaction);
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};


// ==========================================
// UPDATE - Update Transaction
// ==========================================

exports.update = async (req, res) => {
    try {
        const transaction = await Transaction.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        return res.json(transaction);
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};


// ==========================================
// DELETE - Delete Transaction
// ==========================================

exports.remove = async (req, res) => {
    try {
        const transaction = await Transaction.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        return res.json({
            message: "Transaction deleted"
        });
    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};
