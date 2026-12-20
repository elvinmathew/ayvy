// ==========================================
// Import JSON Web Token
// ==========================================

const jwt = require("jsonwebtoken");


// ==========================================
// JWT Authentication Middleware
// ==========================================

module.exports = function auth(req, res, next) {

    // Get Authorization header
    const authorizationHeader =
        req.headers.authorization;


    // ==========================================
    // Check Token Exists
    // ==========================================

    if (
        !authorizationHeader ||
        !authorizationHeader.startsWith("Bearer ")
    ) {

        return res.status(401).json({

            message: "No token provided"

        });

    }


    try {

        // ======================================
        // Extract JWT Token
        // ======================================

        const token =
            authorizationHeader.split(" ")[1];


        // ======================================
        // Verify JWT Token
        // ======================================

        const decoded = jwt.verify(

            token,

            process.env.JWT_SECRET

        );


        // ======================================
        // Store User Data in Request
        // ======================================

        req.user = decoded;


        // ======================================
        // Continue to Controller
        // ======================================

        next();


    } catch (error) {

        // Invalid or expired JWT
        return res.status(401).json({

            message: "Invalid or expired token"

        });

    }

};