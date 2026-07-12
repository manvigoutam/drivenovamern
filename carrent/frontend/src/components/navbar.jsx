import { NavLink, useNavigate } from "react-router-dom";
import { IoCarSport } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { clearAuth, getStoredUser } from "../utils/api";

const Navbar = () => {
    const navigate = useNavigate();
    const user = getStoredUser();

    const handleLogout = () => {
        clearAuth();
        navigate("/login");
    };

    return (
        <>
            <nav
                className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top"
            >
                <div className="container py-2">

                    {/* Logo */}
                    <NavLink
                        className="navbar-brand fw-bold fs-4 d-flex align-items-center gap-2"
                        to="/"
                    >
                        <IoCarSport className="text-success fs-2" />
                        Drive<span className="text-success">Nova</span>
                    </NavLink>

                    {/* Toggle Button */}
                    <button
                        className="navbar-toggler border-0"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNavAltMarkup"
                        aria-controls="navbarNavAltMarkup"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Navbar Content */}
                    <div
                        className="collapse navbar-collapse"
                        id="navbarNavAltMarkup"
                    >

                        {/* Nav Links */}
                        <div className="navbar-nav mx-auto gap-lg-3 text-center">

                            <NavLink
                                className="nav-link fw-semibold nav-hover"
                                to="/"
                            >
                                Home
                            </NavLink>

                            <NavLink
                                className="nav-link fw-semibold nav-hover"
                                to="/cars"
                            >
                                Cars
                            </NavLink>

                            {user && user.role !== "owner" && (
                                <NavLink
                                    className="nav-link fw-semibold nav-hover"
                                    to="/mybookings"
                                >
                                    My Bookings
                                </NavLink>
                            )}
                        </div>

                        {/* Right Section */}
                        <div className="d-flex align-items-center gap-3 flex-column flex-lg-row mt-3 mt-lg-0">

                            {user?.role === "owner" && (
                                <button
                                    className="btn btn-outline-dark px-4 fw-semibold"
                                    onClick={() => navigate("/owner/dashboard")}
                                >
                                    Dashboard
                                </button>
                            )}

                            {user ? (
                                <button
                                    className="btn btn-dark px-4 fw-semibold"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            ) : (
                                <button
                                    className="btn btn-success px-4 fw-semibold d-flex align-items-center gap-2"
                                    onClick={() => navigate("/login")}
                                >
                                    <FaUserCircle />
                                    Login
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
