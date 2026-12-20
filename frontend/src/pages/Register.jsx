import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";


// ==========================================
// Register Component
// ==========================================

export default function Register() {

    // Store registration form data
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    // Store error message
    const [error, setError] = useState("");

    // Used for navigation
    const navigate = useNavigate();


    // ==========================================
    // Handle Input Change
    // ==========================================

    function handleChange(event) {

        const { name, value } = event.target;

        setForm({
            ...form,
            [name]: value
        });
    }


    // ==========================================
    // Handle Registration
    // ==========================================

    async function handleSubmit(event) {

        event.preventDefault();

        // Clear previous error
        setError("");

        try {

            // Send registration data to backend
            const response = await api.post(
                "/auth/register",
                form
            );

            const data = response.data;


            // Save JWT token in localStorage
            localStorage.setItem(
                "token",
                data.token
            );


            // Save user information
            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );


            // Redirect to Dashboard
            navigate("/");

        } catch (error) {

            // Display error message
            setError(
                error.response?.data?.message ||
                "Registration failed"
            );

        }
    }


    // ==========================================
    // Register Page UI
    // ==========================================

    return (

        <div className="auth-page">

            <div className="card shadow auth-card">

                <div className="card-body p-4">


                    {/* Heading */}

                    <h2 className="text-center mb-1">

                        <i className="bi bi-person-plus me-2"></i>

                        Create Account

                    </h2>


<p className="text-center text-muted mb-4">
    Create your <span className="brand-sanskrit text-dark">अyVy (आय-व्यय)</span> account
</p>




                    {/* Error Message */}

                    {error && (

                        <div className="alert alert-danger">

                            {error}

                        </div>

                    )}


                    {/* Registration Form */}

                    <form onSubmit={handleSubmit}>


                        {/* Name */}

                        <div className="mb-3">

                            <label className="form-label">
                                Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />

                        </div>


                        {/* Email */}

                        <div className="mb-3">

                            <label className="form-label">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />

                        </div>


                        {/* Password */}

                        <div className="mb-3">

                            <label className="form-label">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                className="form-control"
                                value={form.password}
                                onChange={handleChange}
                                minLength="6"
                                required
                            />

                            <small className="text-muted">
                                Password must be at least 6 characters.
                            </small>

                        </div>


                        {/* Register Button */}

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                        >

                            <i className="bi bi-person-plus me-2"></i>

                            Register

                        </button>

                    </form>


                    {/* Login Link */}

                    <p className="text-center mt-3 mb-0">

                        Already registered?{" "}

                        <Link to="/login">
                            Login
                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );
}