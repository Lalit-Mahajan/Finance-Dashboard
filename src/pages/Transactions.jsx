import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

function Transactions() {
    const { transactions, role } = useContext(AppContext);
    const [search, setSearch] = useState("");

    const filtered = transactions.filter(t =>
        t.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="card p-4">
            <input
                className="form-control mb-3"
                placeholder="Search..."
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="table table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Category</th>
                        <th>Type</th>
                        {role === "admin" && <th>Action</th>}
                    </tr>
                </thead>

                <tbody>
                    {filtered.map(t => (
                        <tr key={t.id}>
                            <td>{t.date}</td>
                            <td>₹{t.amount}</td>
                            <td>{t.category}</td>
                            <td>
                                <span className={`badge ${t.type === "income" ? "bg-success" : "bg-danger"}`}>
                                    {t.type}
                                </span>
                            </td>
                            {role === "admin" && <td>Edit</td>}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Transactions;