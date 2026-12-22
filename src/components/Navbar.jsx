import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

    const { admin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">

            <Link to="/admin/dashboard" className="navbar-brand fw-bold">
                Office Manager
            </Link>

            <div className="ms-auto d-flex align-items-center gap-3">

                <span className="text-white small">
                    {admin?.name || admin?.username || admin?.email || "Admin"}
                </span>

                <button
                    className="btn btn-light btn-sm"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

};

export default Navbar;