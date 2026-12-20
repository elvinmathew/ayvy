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
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
];

const ExpenseChart = ({ transactions = [] }) => {
  // Filter only expenses (if your transactions have a "type" field)
  const expenses = transactions.filter(
    (t) => !t.type || t.type.toLowerCase() === "expense"
  );

  // Group total amount by category
  const categoryTotals = expenses.reduce((acc, item) => {
    const cat = item.category || "Other";
    acc[cat] = (acc[cat] || 0) + Number(item.amount || 0);
    return acc;
  }, {});

  const data = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value,
  }));

  if (data.length === 0) {
    return (
      <div className="p-6 text-center bg-white rounded-xl shadow border border-gray-100">
        <p className="text-gray-500">Add an expense to see your category chart!</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-xl shadow border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Expenses by Category
      </h2>
      <div className="w-full h-72">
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
            <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpenseChart;
