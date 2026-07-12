import { FaGoogle } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";
import { MdPhone } from "react-icons/md";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { apiRequest, saveAuth } from "../utils/api";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isSignup = location.pathname === "/signup";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await apiRequest(isSignup ? "/auth/register" : "/auth/login", {
        method: "POST",
        body: JSON.stringify(form)
      });
      saveAuth(data);
      navigate(data.user?.role === "owner" ? "/owner/dashboard" : "/cars", { replace: true });
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <>

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-5 col-md-7">

            <div
              className="bg-white shadow-sm p-4"
              style={{
                borderRadius: "15px",
                border: "1px solid #eaeaea"
              }}
            >

              {/* Heading */}
              <div className="text-center mb-4">

                <h2 className="fw-bold">
                  {isSignup ? "Signup" : "Login"}
                </h2>

                <p className="text-muted">
                  Welcome back to{" "}
                  <span className="text-success fw-semibold">
                    DriveNova
                  </span>
                </p>

              </div>

              {/* Form */}
              <form onSubmit={handleSubmit}>
                {error && <div className="alert alert-danger">{error}</div>}

                {isSignup && (
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Name
                    </label>

                    <input
                      type="text"
                      className="form-control py-2"
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                )}

                {/* Email */}
                <div className="mb-3">

                  <label className="form-label fw-semibold">
                    Gmail
                  </label>

                  <input
                    type="email"
                    className="form-control py-2"
                    placeholder="Enter Gmail"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />

                </div>

                {/* Password */}
                <div className="mb-2">

                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control py-2"
                    placeholder="Enter Password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />

                </div>

                {isSignup && (
                  <p className="text-muted small mb-3">
                    Signup creates a customer account. Owner access uses the dedicated owner login.
                  </p>
                )}

                {/* Forgot Password */}
                <div className="text-end mb-4">

                  <NavLink
                    to="/reset-password"
                    className="text-decoration-none text-success"
                  >
                    Forgot Password?
                  </NavLink>

                </div>

                {/* Login Button */}
                <div className="d-grid">

                  <button
                    type="submit"
                    className="btn btn-success py-2 fw-semibold"
                  >
                    {isSignup ? "Signup" : "Login"}
                  </button>

                </div>

                {/* Signup */}
                <div className="text-center mt-4">

                  <span className="text-muted">
                    {isSignup ? "Already have an account?" : "Don't have an account?"}
                  </span>

                  <NavLink
                    to={isSignup ? "/login" : "/signup"}
                    className="ms-2 text-decoration-none fw-semibold text-success"
                  >
                    {isSignup ? "Login" : "Signup"}
                  </NavLink>

                </div>

                {/* Divider */}
                <div className="d-flex align-items-center my-4">

                  <hr className="w-100" />

                  <span className="px-2 text-muted">
                    OR
                  </span>

                  <hr className="w-100" />

                </div>

                {/* Social Buttons */}
                <div className="d-grid gap-2">

                  <button type="button" className="btn border py-2">

                    <FaGoogle className="me-2 text-danger" />

                    Continue with Google

                  </button>

                  <button type="button" className="btn border py-2">

                    <FaFacebook className="me-2 text-primary" />

                    Continue with Facebook

                  </button>

                  <button type="button" className="btn border py-2">

                    <MdPhone className="me-2 text-success" />

                    Continue with Phone

                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </>
  );
};

export default Login;
