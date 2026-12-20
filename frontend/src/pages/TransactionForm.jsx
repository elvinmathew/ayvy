import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import api from "../services/api";


// ==========================================
// Get Today's Date
// ==========================================

const getTodayDate = () => {
    return new Date().toISOString().slice(0, 10);
};


// ==========================================
// Transaction Form Component
// ==========================================

export default function TransactionForm() {

    // Get transaction ID from URL
    // ID exists when editing a transaction
    const { id } = useParams();

    // Used for navigation
    const navigate = useNavigate();


    // ==========================================
    // Form State
    // ==========================================

    const [form, setForm] = useState({
        type: "expense",
        category: "Food",
        amount: "",
        description: "",
        date: getTodayDate()
    });


    // Store error message
    const [error, setError] = useState("");


    // ==========================================
    // Load Transaction for Edit
    // ==========================================

    useEffect(() => {

        // Run only when transaction ID exists
        if (id) {

            api.get(`/transactions/${id}`)

                .then((response) => {

                    const transaction = response.data;

                    setForm({
                        type: transaction.type,
                        category: transaction.category,
                        amount: transaction.amount,
                        description: transaction.description || "",
                        date: transaction.date.slice(0, 10)
                    });

                })

                .catch((error) => {

                    console.error(error);

                    setError(
                        "Could not load transaction"
                    );

                });

        }

    }, [id]);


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
    // Add / Update Transaction
    // ==========================================

    async function handleSubmit(event) {

        event.preventDefault();

        // Clear previous error
        setError("");

        try {

            // ----------------------------------
            // UPDATE Transaction
            // ----------------------------------

            if (id) {

                await api.put(
                    `/transactions/${id}`,
                    form
                );

            }

            // ----------------------------------
            // CREATE Transaction
            // ----------------------------------

            else {

                await api.post(
                    "/transactions",
                    form
                );

            }


            // Redirect to Dashboard
            navigate("/");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Could not save transaction"
            );

        }

    }


    // ==========================================
    // Transaction Form UI
    // ==========================================

    return (
        <>

            {/* Navbar */}
            <Navbar />


            <main className="container py-4">

                <div className="card shadow-sm form-card mx-auto">

                    <div className="card-body p-4">


                        {/* Page Heading */}

                        <h2 className="mb-4">

                            {id ? "Edit" : "Add"} Transaction

                        </h2>


                        {/* Error Message */}

                        {error && (

                            <div className="alert alert-danger">

                                {error}

                            </div>

                        )}


                        {/* Transaction Form */}

                        <form onSubmit={handleSubmit}>


                            {/* ==========================
                                Transaction Type
                            ========================== */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Type
                                </label>

                                <select
                                    name="type"
                                    className="form-select"
                                    value={form.type}
                                    onChange={handleChange}
                                >

                                    <option value="expense">
                                        Expense
                                    </option>

                                    <option value="income">
                                        Income
                                    </option>

                                </select>

                            </div>


                            {/* ==========================
                                Category
                            ========================== */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Category
                                </label>

                                <input
                                    type="text"
                                    name="category"
                                    className="form-control"
                                    value={form.category}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            {/* ==========================
                                Amount
                            ========================== */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Amount
                                </label>

                                <input
                                    type="number"
                                    name="amount"
                                    className="form-control"
                                    min="0.01"
                                    step="0.01"
                                    value={form.amount}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            {/* ==========================
                                Date
                            ========================== */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Date
                                </label>

                                <input
                                    type="date"
                                    name="date"
                                    className="form-control"
                                    value={form.date}
                                    onChange={handleChange}
                                    required
                                />

                            </div>


                            {/* ==========================
                                Description
                            ========================== */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    className="form-control"
                                    rows="3"
                                    value={form.description}
                                    onChange={handleChange}
                                />

                            </div>


                            {/* ==========================
                                Buttons
                            ========================== */}

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >

                                <i
                                    className={
                                        id
                                            ? "bi bi-pencil-square me-2"
                                            : "bi bi-plus-circle me-2"
                                    }
                                ></i>

                                {id ? "Update" : "Save"} Transaction

                            </button>


                            <button
                                type="button"
                                className="btn btn-secondary ms-2"
                                onClick={() => navigate("/")}
                            >

                                Cancel

                            </button>

                        </form>

                    </div>

                </div>

            </main>

        </>
    );
}