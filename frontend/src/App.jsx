import {
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Transactions from "./pages/Transactions";
import TransactionForm from "./pages/TransactionForm";


// ==========================================
// Protected Page Wrapper
// ==========================================

const ProtectedPage = ({ children }) => {

    return (
        <ProtectedRoute>
            {children}
        </ProtectedRoute>
    );

};


// ==========================================
// Main App
// ==========================================

export default function App() {

    return (

        <Routes>

            {/* ==================================
                Public Routes
            ================================== */}


            {/* Login */}
            <Route
                path="/login"
                element={<Login />}
            />


            {/* Register */}
            <Route
                path="/register"
                element={<Register />}
            />


            {/* ==================================
                Protected Routes
            ================================== */}


            {/* Dashboard */}
            <Route
                path="/"
                element={
                    <ProtectedPage>
                        <Dashboard />
                    </ProtectedPage>
                }
            />


            {/* All Transactions */}
            <Route
                path="/transactions"
                element={
                    <ProtectedPage>
                        <Transactions />
                    </ProtectedPage>
                }
            />


            {/* Add New Transaction */}
            <Route
                path="/transaction/new"
                element={
                    <ProtectedPage>
                        <TransactionForm />
                    </ProtectedPage>
                }
            />


            {/* Edit Transaction */}
            <Route
                path="/transaction/:id/edit"
                element={
                    <ProtectedPage>
                        <TransactionForm />
                    </ProtectedPage>
                }
            />


            {/* ==================================
                Invalid Route
            ================================== */}

            <Route
                path="*"
                element={
                    <Navigate
                        to="/"
                        replace
                    />
                }
            />

        </Routes>

    );
}