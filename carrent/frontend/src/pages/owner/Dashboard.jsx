import Title from "../../components/owner/Title";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { FaCarSide, FaClipboardList, FaClock, FaCheckCircle } from "react-icons/fa";
import { apiRequest, getStoredUser } from "../../utils/api";

const Dashboard = () => {
    const user = getStoredUser() || { name: "Owner", image: "" };

    const [data, setData] = useState({
        totalCars: 0,
        totalBookings: 0,
        pendingBookings: 0,
        completedBookings: 0,
        availableCars: 0,
        bookedCars: 0,
        recentBookings: [],
        monthlyRevenue: 0
    });
    const [error, setError] = useState("");

    const dashboardCards = [
        {
            title: "Total Cars",
            value: data.totalCars,
            icon: <FaCarSide className="fs-3 text-primary" />
        },
        {
            title: "Bookings",
            value: data.totalBookings,
            icon: <FaClipboardList className="fs-3 text-warning" />
        },
        {
            title: "Pending",
            value: data.pendingBookings,
            icon: <FaClock className="fs-3 text-danger" />
        },
        {
            title: "Booked Cars",
            value: data.bookedCars,
            icon: <FaCheckCircle className="fs-3 text-success" />
        }
    ];

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const data = await apiRequest("/owner/dashboard");
                setData({
                    totalCars: data.totalCars || 0,
                    totalBookings: data.totalBookings || 0,
                    pendingBookings: data.pendingBookings || 0,
                    completedBookings: data.completedBookings || 0,
                    availableCars: data.availableCars || 0,
                    bookedCars: data.bookedCars || 0,
                    recentBookings: data.recentBookings || [],
                    monthlyRevenue: data.monthlyRevenue || 0
                });
            } catch (error) {
                setError(error.message);
            }
        };

        loadDashboard();
    }, []);

    return (
        <>
            {/* Main Container */}
            <div className="container py-5">
                <div className="row g-4">

                    {/* Left Side */}
                    <div className="col-lg-8">

                        {/* Profile Card */}
                        <div className="card border-0 shadow-sm mb-4 p-3">
                            <div className="d-flex align-items-center gap-3">
                                <img
                                    className="image-owner rounded-circle border border-3 border-success"
                                    src={user.image || "/car1.jpg"}
                                    alt="owner"
                                    onError={(e)=>{e.currentTarget.src="/car1.jpg"}}
                                    style={{
                                        width: "90px",
                                        height: "90px",
                                        objectFit: "cover"
                                    }}
                                />
                                <div>
                                    <h4 className="fw-bold mb-1">
                                        Welcome, {user.name}
                                    </h4>
                                    <p className="text-muted mb-0">
                                        Manage your cars and bookings easily.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Title */}
                        <Title
                            title="Admin Dashboard"
                            subtitle="Monitor overall platform performance including total cars, bookings, revenue and recent activities"
                        />
                        {error && <div className="alert alert-danger">{error}</div>}

                        {/* Dashboard Cards */}
                        <div className="row g-3 mt-2">
                            {
                                dashboardCards.map((card, index) => {
                                    return (
                                        <div className="col-md-6 col-lg-3" key={index}>
                                            <div className="card border-0 shadow-sm h-100 dashboard-card">
                                                <div className="card-body d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <h6 className="text-muted">
                                                            {card.title}
                                                        </h6>
                                                        <h3 className="fw-bold">
                                                            {card.value}
                                                        </h3>
                                                    </div>
                                                    {card.icon}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            }
                        </div>

                        {/* Recent Bookings */}
                        <div className="card border-0 shadow-sm mt-4">
                            <div className="card-header bg-white fw-bold">
                                Recent Bookings
                            </div>

                            <div className="table-responsive">
                                <table className="table align-middle mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Brand</th>
                                            <th>Category</th>
                                            <th>Date</th>
                                            <th>Price</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {
                                            data.recentBookings.map((booking, index) => {
                                                return (
                                                    <tr key={index}>
                                                        <td className="fw-semibold">
                                                            {booking.car?.brand || "Car removed"}
                                                        </td>

                                                        <td>
                                                            {booking.car?.category || "-"}
                                                        </td>

                                                        <td>
                                                            {booking.createdAt}
                                                        </td>

                                                        <td className="fw-bold text-success">
                                                            <FaIndianRupeeSign />
                                                            {booking.price || booking.totalPrice}
                                                        </td>

                                                        <td>
                                                            <span
                                                                className={`badge ${
                                                                    booking.status === "confirmed"
                                                                        ? "bg-success"
                                                                        : "bg-warning text-dark"
                                                                }`}
                                                            >
                                                                {booking.status}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        }
                                        {data.recentBookings.length === 0 && (
                                            <tr>
                                                <td colSpan="5" className="text-center text-muted py-4">
                                                    No recent bookings yet.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="col-lg-4">

                        {/* Revenue Card */}
                        <div className="card border-0 shadow-sm mb-4 bg-success text-white">
                            <div className="card-body text-center py-4">
                                <p className="mb-2 fs-5">Monthly Revenue</p>

                                <h2 className="fw-bold">
                                    <FaIndianRupeeSign />
                                    {data.monthlyRevenue}
                                </h2>
                            </div>
                        </div>

                        {/* Action Cards */}
                        <div className="card border-0 shadow-sm mb-3">
                            <div className="card-body text-center">
                                <h5 className="fw-bold mb-3">Add New Car</h5>

                                <NavLink
                                    to="/owner/addcar"
                                    className="btn btn-primary px-4"
                                >
                                    Add Car
                                </NavLink>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm mb-3">
                            <div className="card-body text-center">
                                <h5 className="fw-bold mb-3">Manage Cars</h5>

                                <NavLink
                                    to="/owner/managecar"
                                    className="btn btn-dark px-4"
                                >
                                    Manage Cars
                                </NavLink>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm">
                            <div className="card-body text-center">
                                <h5 className="fw-bold mb-3">
                                    Manage Bookings
                                </h5>

                                <NavLink
                                    to="/owner/managebookings"
                                    className="btn btn-success px-4"
                                >
                                    Manage Bookings
                                </NavLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Dashboard;
