import { useEffect, useState } from "react";
import Title from "../components/Title";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { apiRequest } from "../utils/api";

const Mybookings = () => {

    const [bookings, setBookings] = useState([]);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const loadBookings = async () => {
            try {
                const data = await apiRequest("/bookings/mine");
                setBookings(data.bookings || []);
            } catch (error) {
                setError(error.message);
            }
        };

        loadBookings();
    }, []);

    const cancelBooking = async (id) => {
        try {
            setError("");
            setMessage("");
            const data = await apiRequest(`/bookings/${id}`, { method: "DELETE" });
            setBookings((prev) => prev.map((booking) => booking._id === id ? data.booking : booking));
            setMessage(data.message || "Booking cancelled");
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div>

            <div className="container mt-5">
                <Title
                    title="My Bookings"
                    subtitle="View and manage your car bookings"
                />
            </div>

            <div className="container mt-5">

                <div className="row">
                    {error && <div className="alert alert-danger">{error}</div>}
                    {message && <div className="alert alert-success">{message}</div>}

                    {
                        bookings?.map((booking, index) => {

                            return (

                                <div className="col-lg-12 mb-4" key={booking._id}>

                                    <div className="card shadow border-0">

                                        <div className="row g-0">

                                            {/* Image */}
                                            <div className="col-md-4">
                                                <img
                                                    src={booking?.car?.image}
                                                    className="img-fluid rounded-start h-100"
                                                    alt=""
                                                    style={{
                                                        objectFit: "cover"
                                                    }}
                                                />
                                            </div>

                                            {/* Content */}
                                            <div className="col-md-8">

                                                <div className="card-body">

                                                    <h5 className="fw-bold mb-3">
                                                        Booking #{index + 1}
                                                    </h5>

                                                    <table className="table table-bordered">

                                                        <tbody>

                                                            <tr>
                                                                <td>Brand</td>
                                                                <td>{booking?.car?.brand}</td>
                                                            </tr>

                                                            <tr>
                                                                <td>Category</td>
                                                                <td>{booking?.car?.category}</td>
                                                            </tr>

                                                            <tr>
                                                                <td>Seating Capacity</td>
                                                                <td>
                                                                    {booking?.car?.seating_capacity}
                                                                </td>
                                                            </tr>

                                                            <tr>
                                                                <td>Status</td>

                                                                <td>
                                                                    <span className={`badge ${
                                                                        booking?.status === "confirmed" ? "bg-success" :
                                                                        booking?.status === "completed" ? "bg-primary" :
                                                                        booking?.status === "cancelled" ? "bg-danger" :
                                                                        "bg-warning text-dark"
                                                                    }`}>
                                                                        {booking?.status}
                                                                    </span>
                                                                </td>
                                                            </tr>

                                                            <tr>
                                                                <td>Rental Period</td>

                                                                <td>
                                                                    {booking?.pickupDate}
                                                                    {" "}to{" "}
                                                                    {booking?.returnDate}
                                                                </td>
                                                            </tr>

                                                            <tr>
                                                                <td>Pickup Location</td>

                                                                <td>
                                                                    {booking?.car?.location}
                                                                </td>
                                                            </tr>

                                                            <tr>
                                                                <td>Total Price</td>

                                                                <td className="text-success fw-bold">
                                                                    <FaIndianRupeeSign />
                                                                    {booking?.price || booking?.totalPrice}
                                                                </td>
                                                            </tr>

                                                            <tr>
                                                                <td>Payment</td>
                                                                <td>{booking?.paymentMethod || booking?.payment || "cash"} ({booking?.paymentStatus || "pending"})</td>
                                                            </tr>

                                                            <tr>
                                                                <td>Booked On</td>

                                                                <td>
                                                                    {booking?.createdAt}
                                                                </td>
                                                            </tr>

                                                        </tbody>

                                                    </table>
                                                    {["pending","confirmed"].includes(booking.status) && (
                                                        <button className="btn btn-outline-danger" onClick={() => cancelBooking(booking._id)}>
                                                            Cancel Booking
                                                        </button>
                                                    )}

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            );
                        })
                    }

                    {!error && bookings.length === 0 && (
                        <p className="text-muted">No bookings yet.</p>
                    )}

                </div>

            </div>

        </div>
    );
};

export default Mybookings
