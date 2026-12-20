import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import api from "../services/api";
import ExpenseChart from "../components/ExpenseChart";

const money = (amount) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
};

export default function Dashboard() {
    const [transactions, setTransactions] = useState([]);
    const [summary, setSummary] = useState({
        income: 0,
        expense: 0,
        balance: 0
    });
    const [error, setError] = useState("");

    useEffect(() => {
        Promise.all([
            api.get("/transactions/summary"),
            api.get("/transactions", { params: { page: 1, limit: 5 } })
        ])
            .then(([summaryRes, listRes]) => {
                setSummary(summaryRes.data);
                setTransactions(listRes.data.transactions);
                setError("");
            })
            .catch((err) => {
                console.error("Error loading dashboard:", err);
                setError("Could not load dashboard summary");
            });
    }, []);

    const cards = [
        {
            title: "Income",
            value: summary.income,
            icon: "bi-arrow-down-left-circle",
            badgeClass: "badge-income",
            valueClass: "text-success"
        },
        {
            title: "Expense",
            value: summary.expense,
            icon: "bi-arrow-up-right-circle",
            badgeClass: "badge-expense",
            valueClass: "text-danger"
        },
        {
            title: "Net Balance",
            value: summary.balance,
            icon: "bi-currency-rupee",
            badgeClass: "badge-balance",
            valueClass: summary.balance >= 0 ? "text-dark" : "text-danger"
        }
    ];

    return (
        <>
            <Navbar />

            <main className="container py-4">
                {/* Top Header — No Add Button Here */}
                <div className="mb-4">
                    <h2 className="fw-bold mb-1">Financial Overview</h2>
                    <p className="text-muted mb-0">
                        Track your daily income and expenses effortlessly
                    </p>
                </div>

                {error && <div className="alert alert-danger">{error}</div>}

                <div className="row g-3">
                    {cards.map((card) => (
                        <div className="col-md-4" key={card.title}>
                            <div className="card shadow-sm stat-card h-100">
                                <div className="card-body p-4 d-flex align-items-center justify-content-between">
                                    <div>
                                        <span className="text-muted small text-uppercase fw-semibold">
                                            {card.title}
                                        </span>
                                        <h3 className={`fw-bold mt-1 mb-0 ${card.valueClass}`}>
                                            {money(card.value)}
                                        </h3>
                                    </div>

                                    <div className={`icon-badge ${card.badgeClass}`}>
                                        <i className={`bi ${card.icon}`}></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="card shadow-sm mt-4 overflow-hidden">
                    <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                        <h5 className="mb-0 fw-bold">Recent Transactions</h5>
                        <Link to="/transactions" className="text-decoration-none small fw-semibold">
                            View All <i className="bi bi-arrow-right"></i>
                        </Link>
                    </div>

                    <div className="card-body p-0">
                        {transactions.length === 0 ? (
                            <p className="text-muted p-4 mb-0">
                                No transactions yet. Click "Add Transaction" below to begin.
                            </p>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover mb-0">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Category</th>
                                            <th>Type</th>
                                            <th className="text-end">Amount</th>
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
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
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
