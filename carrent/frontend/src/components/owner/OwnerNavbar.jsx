import { NavLink, useNavigate } from "react-router-dom";
import { MdCarRental } from "react-icons/md";
import { clearAuth } from "../../utils/api";

const OwnerNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary">
      <div className="container py-2">
        <NavLink className="navbar-brand fw-bold fs-4" to="/owner/dashboard">
          <MdCarRental className="me-1" />
          Drive<span className="text-success">Nova</span>
        </NavLink>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#ownerNavbar"
          aria-controls="ownerNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="ownerNavbar">
          <div className="navbar-nav mx-auto gap-lg-3 text-center">
            <NavLink className="nav-link fw-semibold" to="/owner/dashboard">
              Dashboard
            </NavLink>
            <NavLink className="nav-link fw-semibold" to="/owner/addcar">
              Add Car
            </NavLink>
            <NavLink className="nav-link fw-semibold" to="/owner/managecar">
              Manage Cars
            </NavLink>
            <NavLink className="nav-link fw-semibold" to="/owner/managebookings">
              Bookings
            </NavLink>
            <NavLink className="nav-link fw-semibold" to="/cars">
              View Site
            </NavLink>
          </div>

          <button className="btn btn-outline-light px-4 fw-semibold" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default OwnerNavbar;
