import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import SummaryCard from "../components/SummaryCard";
import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from "recharts";

function Dashboard() {
    const { transactions } = useContext(AppContext);

    const income = transactions.filter(t => t.type === "income")
        .reduce((a, b) => a + b.amount, 0);

    const expense = transactions.filter(t => t.type === "expense")
        .reduce((a, b) => a + b.amount, 0);

    const chartData = transactions.map(t => ({
        date: t.date,
        amount: t.type === "income" ? t.amount : -t.amount
    }));

    const categoryData = Object.values(
        transactions.reduce((acc, t) => {
            if (t.type === "expense") {
                acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
                acc[t.category].value += t.amount;
            }
            return acc;
        }, {})
    );

    return (
        <div className="row g-4">


            <div className="col-md-4">
                <SummaryCard title="Balance" amount={income - expense} icon="bi-wallet2" color="bg-primary" />
            </div>
            <div className="col-md-4">
                <SummaryCard title="Income" amount={income} icon="bi-arrow-up" color="bg-success" />
            </div>
            <div className="col-md-4">
                <SummaryCard title="Expenses" amount={expense} icon="bi-arrow-down" color="bg-danger" />
            </div>


            <div className="col-md-6">
                <div className="card p-3">
                    <h5>Balance Trend</h5>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip />
                            <Line dataKey="amount" stroke="#0d6efd" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>


            <div className="col-md-6">
                <div className="card p-3" style={{ height: "350px" }}>
                    <h5>Spending Breakdown</h5>

                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={categoryData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={100}
                                label
                            >
                                {categoryData.map((_, i) => (
                                    <Cell key={i} fill={["#0d6efd", "#198754", "#ffc107", "#dc3545"][i % 4]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

        </div>
    );
}

export default Dashboard;