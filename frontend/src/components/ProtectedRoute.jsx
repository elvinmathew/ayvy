import { Navigate } from "react-router-dom";


// ==========================================
// Protected Route Component
// ==========================================

export default function ProtectedRoute({ children }) {

    // Get JWT token from localStorage
    const token = localStorage.getItem("token");


    // ==========================================
    // Check User Authentication
    // ==========================================

    // If token does not exist,
    // redirect user to Login page
    if (!token) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }


    // If token exists,
    // allow user to access protected page
    return children;
}