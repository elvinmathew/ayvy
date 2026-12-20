import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    function handleChange(event) {
        const { name, value } = event.target;
        setForm({ ...form, [name]: value });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        try {
            const response = await api.post("/auth/login", form);
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        }
    }

    return (
        <div className="auth-page">
            <div className="card shadow-sm auth-card">
                <div className="card-body p-4 p-md-5">
  <h1 className="text-center mb-1 brand-sanskrit display-6">
    अyVy <span className="fs-5 text-muted">(आय-व्यय)</span>
</h1>

                    <p className="text-center text-muted mb-4">
                        Sign in to manage your personal ledger
                    </p>

                    {error && <div className="alert alert-danger">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <label className="form-label fw-medium">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control mb-3"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                        <label className="form-label fw-medium">Password</label>
                        <div className="input-group mb-4">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                className="form-control"
                                placeholder="Enter your password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                            </button>
                        </div>

                        <button type="submit" className="btn btn-primary w-100">
                            <i className="bi bi-box-arrow-in-right me-2"></i>
                            Login
                        </button>
                    </form>

                    <p className="text-center mt-4 mb-0 text-muted">
                        Don't have an account?{" "}
                        <Link to="/register" className="fw-semibold text-decoration-none">
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
