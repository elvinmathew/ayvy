import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#7b112c",
  "#198754",
  "#f59e0b",
  "#0d6efd",
  "#6f42c1",
  "#0dcaf0",
  "#fd7e14",
];

const ExpenseChart = ({ transactions = [] }) => {
  const expenses = transactions.filter(
    (t) => t.type && t.type.toLowerCase() === "expense"
  );

  const categoryTotals = expenses.reduce((acc, item) => {
    const cat = item.category || "Other";
    acc[cat] = (acc[cat] || 0) + Number(item.amount || 0);
    return acc;
  }, {});

  const data = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="card shadow-sm mt-4">
      <div className="card-header bg-white py-3">
        <h5 className="mb-0 fw-bold">Expenses by Category</h5>
      </div>
      <div className="card-body">
        {data.length === 0 ? (
          <p className="text-muted mb-0">
            Add an expense transaction to see your category breakdown chart.
          </p>
        ) : (
          <div style={{ width: "100%", height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {data.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) =>
                    new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency: "INR",
                    }).format(value)
                  }
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseChart;