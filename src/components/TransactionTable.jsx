import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import TransactionTable from "../components/TransactionTable";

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

            <TransactionTable data={filtered} role={role} />
        </div>
    );
}

export default Transactions;