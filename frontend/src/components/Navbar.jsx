
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <nav className="main-navbar">
            <Link
                to={user?.role === "security" ? "/security" : "/resident"}
                className="navbar-logo"
            >
                ParcelTrail<span>.</span>
            </Link>

            <div className="navbar-right">
                <span className="navbar-welcome">
                    Welcome, {user?.name}
                </span>

                <button
                    className="navbar-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
