import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import api from "../services/api";

const money = (amount) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
};

export default function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const [search, setSearch] = useState("");
    const [type, setType] = useState("all");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [error, setError] = useState("");

    async function loadTransactions(targetPage = page) {
        try {
            const response = await api.get("/transactions", {
                params: {
                    q: search,
                    type: type,
                    page: targetPage,
                    limit: 5
                }
            });

            setTransactions(response.data.transactions);
            setPage(response.data.page);
            setTotalPages(response.data.totalPages);
            setError("");
        } catch (err) {
            console.error(err);
            setError("Could not load transactions");
        }
    }

    useEffect(() => {
        loadTransactions(1);
    }, [type]);

    async function deleteTransaction(id) {
        const confirmDelete = window.confirm("Delete this transaction?");
        if (!confirmDelete) return;

        try {
            await api.delete(`/transactions/${id}`);
            await loadTransactions(page);
        } catch (err) {
            console.error(err);
            setError("Could not delete transaction");
        }
    }

    return (
        <>
            <Navbar />

            <main className="container py-4">
                {/* Top Header — No Add Button Here */}
                <div className="mb-3">
                    <h2 className="fw-bold mb-1">Transactions</h2>
                    <p className="text-muted mb-0">
                        Search, filter, edit, or delete your records
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger mt-3">{error}</div>
                )}

                <div className="row g-2 my-3">
                    <div className="col-md-7">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search category or description"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            onKeyUp={(event) => {
                                if (event.key === "Enter") {
                                    loadTransactions(1);
                                }
                            }}
                        />
                    </div>

                    <div className="col-md-3">
                        <select
                            className="form-select"
                            value={type}
                            onChange={(event) => setType(event.target.value)}
                        >
                            <option value="all">All</option>
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>
                    </div>

                    <div className="col-md-2">
                        <button
                            type="button"
                            className="btn btn-dark w-100"
                            onClick={() => loadTransactions(1)}
                        >
                            <i className="bi bi-search me-2"></i>
                            Search
                        </button>
                    </div>
                </div>

                <div className="card shadow-sm overflow-hidden">
                    <div className="table-responsive">
                        <table className="table table-hover mb-0">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Category</th>
                                    <th>Type</th>
                                    <th>Description</th>
                                    <th className="text-end">Amount</th>
                                    <th className="text-end">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {transactions.map((transaction) => (
                                    <tr key={transaction._id}>
                                        <td className="text-muted">
                                            {new Date(transaction.date).toLocaleDateString("en-IN")}
                                        </td>
                                        <td className="fw-medium">{transaction.category}</td>
                                        <td>
                                            <span
                                                className={`badge rounded-pill ${
                                                    transaction.type === "income"
                                                        ? "text-bg-success"
                                                        : "text-bg-danger"
                                                }`}
                                            >
                                                {transaction.type}
                                            </span>
                                        </td>
                                        <td>{transaction.description || "-"}</td>
                                        <td
                                            className={`text-end fw-semibold ${
                                                transaction.type === "income"
                                                    ? "text-success"
                                                    : "text-danger"
                                            }`}
                                        >
                                            {transaction.type === "income" ? "+" : "-"}
                                            {money(transaction.amount)}
                                        </td>
                                        <td className="text-end">
                                            <Link
                                                className="btn btn-sm btn-outline-primary me-2"
                                                to={`/transaction/${transaction._id}/edit`}
                                            >
                                                <i className="bi bi-pencil me-1"></i>
                                                Edit
                                            </Link>

                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => deleteTransaction(transaction._id)}
                                            >
                                                <i className="bi bi-trash me-1"></i>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {transactions.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="text-center py-4 text-muted">
                                            No transactions found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination Controls */}
                <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="text-muted small">
                        Page {page} of {totalPages}
                    </span>

                    <div className="btn-group">
                        <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm"
                            disabled={page <= 1}
                            onClick={() => loadTransactions(page - 1)}
                        >
                            Previous
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm"
                            disabled={page >= totalPages}
                            onClick={() => loadTransactions(page + 1)}
                        >
                            Next
                        </button>
                    </div>
                </div>

                {/* Add Transaction Button Placed at the Bottom */}
                <div className="d-flex justify-content-end mt-4">
                    <Link className="btn btn-primary" to="/transaction/new">
                        <i className="bi bi-plus-circle me-2"></i>
                        Add Transaction
                    </Link>
                </div>
            </main>
        </>
    );
}
