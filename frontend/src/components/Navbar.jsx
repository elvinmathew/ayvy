import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    }

    const isActive = (path) =>
        location.pathname === path
            ? "text-white fw-semibold border-bottom border-warning pb-1"
            : "text-white-50";

    return (
        <nav className="navbar navbar-dark ayvyay-navbar navbar-expand-lg">
            <div className="container">
                {/* Brand without wallet icon */}
                <Link className="navbar-brand fs-3 brand-sanskrit text-white" to="/">
    <span className="text-warning">अ</span>yVy <span className="fs-6 text-warning fw-normal">(आय-व्यय)</span>
</Link>


                <div className="d-flex align-items-center gap-4">
                    <Link className={`text-decoration-none ${isActive("/")}`} to="/">
                        <i className="bi bi-grid-1x2 me-1"></i>
                        Dashboard
                    </Link>

                    <Link
                        className={`text-decoration-none ${isActive("/transactions")}`}
                        to="/transactions"
                    >
                        <i className="bi bi-journal-text me-1"></i>
                        Transactions
                    </Link>

                    <Link className="btn btn-accent btn-sm px-3" to="/transaction/new">
                        <i className="bi bi-plus-lg me-1"></i>
                        Add
                    </Link>

                    <span className="text-light d-none d-md-inline small">
                        <i className="bi bi-person-circle me-1 text-warning"></i>
                        {user.name}
                    </span>

                    <button
                        type="button"
                        className="btn btn-outline-light btn-sm"
                        onClick={handleLogout}
                    >
                        <i className="bi bi-box-arrow-right me-1"></i>
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}
