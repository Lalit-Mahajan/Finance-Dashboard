import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Insights() {
    const { transactions } = useContext(AppContext);

    const expenses = transactions.filter(t => t.type === "expense");

    const highest = expenses.length
        ? expenses.reduce((max, t) => t.amount > max.amount ? t : max)
        : null;

    return (
        <div className="card p-4">
            <h4>Insights</h4>

            {highest ? (
                <div className="alert alert-info">
                    Highest Spending: <b>{highest.category}</b> ₹{highest.amount}
                </div>
            ) : (
                <p>No expense data</p>
            )}
        </div>
    );
}

export default Insights;