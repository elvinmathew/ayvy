// ==========================================
// Import Required Packages
// ==========================================

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ==========================================
// Import User Model
// ==========================================

const User = require("../models/User");


// ==========================================
// Generate JWT Token
// ==========================================

const generateToken = (user) => {

    return jwt.sign(

        // Data stored inside JWT
        {
            id: user._id,
            email: user.email
        },

        // Secret key from .env
        process.env.JWT_SECRET,

        // Token expires after 7 days
        {
            expiresIn: "7d"
        }

    );
};


// ==========================================
// REGISTER USER
// ==========================================

exports.register = async (req, res) => {

    try {

        // Get data from request body
        const {
            name,
            email,
            password
        } = req.body;


        // --------------------------------------
        // Validate Required Fields
        // --------------------------------------

        if (!name || !email || !password) {

            return res.status(400).json({
                message: "All fields are required"
            });

        }


        // --------------------------------------
        // Validate Password Length
        // --------------------------------------

        if (password.length < 6) {

            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });

        }


        // Convert email to lowercase
        const normalizedEmail = email.toLowerCase();


        // --------------------------------------
        // Check Existing User
        // --------------------------------------

        const existingUser = await User.findOne({
            email: normalizedEmail
        });


        if (existingUser) {

            return res.status(400).json({
                message: "Email already registered"
            });

        }


        // --------------------------------------
        // Hash Password
        // --------------------------------------

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );


        // --------------------------------------
        // Create User in MongoDB
        // --------------------------------------

        const user = await User.create({

            name: name,

            email: normalizedEmail,

            password: hashedPassword

        });


        // --------------------------------------
        // Generate JWT
        // --------------------------------------

        const token = generateToken(user);


        // --------------------------------------
        // Send Response
        // --------------------------------------

        return res.status(201).json({

            token: token,

            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }

        });


    } catch (error) {

        return res.status(500).json({

            message: error.message

        });

    }

};


// ==========================================
// LOGIN USER
// ==========================================

exports.login = async (req, res) => {

    try {

        // Get login information
        const {
            email,
            password
        } = req.body;


        // --------------------------------------
        // Find User by Email
        // --------------------------------------

        const user = await User.findOne({

            email: (email || "").toLowerCase()

        });


        // --------------------------------------
        // Check Password
        // --------------------------------------

        let passwordCorrect = false;


        if (user) {

            passwordCorrect = await bcrypt.compare(

                password || "",

                user.password

            );

        }


        // --------------------------------------
        // Invalid Login
        // --------------------------------------

        if (!user || !passwordCorrect) {

            return res.status(400).json({

                message: "Invalid email or password"

            });

        }


        // --------------------------------------
        // Generate JWT
        // --------------------------------------

        const token = generateToken(user);


        // --------------------------------------
        // Send Login Response
        // --------------------------------------

        return res.json({

            token: token,

            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }

        });


    } catch (error) {

        return res.status(500).json({

            message: error.message

        });

    }

};