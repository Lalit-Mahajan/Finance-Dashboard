import { Link } from "react-router-dom";
import RoleSwitcher from "./RoleSwitcher";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Navbar() {
    const { theme, setTheme } = useContext(AppContext);

    return (
        <nav className="navbar navbar-dark bg-dark px-4">
            <h4 className="text-white">
                <i className="bi bi-graph-up-arrow me-2"></i>
                Finance Dashboard
            </h4>

            <div>
                <Link to="/" className="btn btn-light me-2">Dashboard</Link>
                <Link to="/transactions" className="btn btn-light me-2">Transactions</Link>
                <Link to="/insights" className="btn btn-light">Insights</Link>
            </div>

            <div className="d-flex align-items-center gap-3">
                <button
                    className="btn btn-warning"
                    onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                >
                    {theme === "light" ? "🌙" : "☀️"}
                </button>
                <RoleSwitcher />
            </div>
        </nav>
    );
}

export default Navbar;