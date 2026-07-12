import { useNavigate } from "react-router-dom";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { IoPersonSharp } from "react-icons/io5";

const CarCard = ({ car }) => {

  const navigate = useNavigate();

  return (

    <div
      className="card border-0 shadow-sm h-100"
      style={{
        borderRadius: "20px",
        overflow: "hidden",
        transition: "0.3s"
      }}
    >

      {/* Image */}
      <div className="position-relative">

        <img
          src={car.image || "/car1.jpg"}
          className="card-img-top"
          alt={car.brand}
          onError={(e) => {
            e.currentTarget.src = "/car1.jpg";
          }}
          onClick={() =>
            navigate(`/car-detail/${car._id}`)
          }
          style={{
            height: "240px",
            objectFit: "cover",
            cursor: "pointer"
          }}
        />

        {/* Availability */}
        <span
          className="position-absolute top-0 end-0 m-3 px-3 py-2"
          style={{
            background: car.isAvailable ? "#22c55e" : "#dc2626",
            color: "white",
            borderRadius: "30px",
            fontSize: "14px",
            fontWeight: "600"
          }}
        >
          {car.isAvailable ? "Available" : "Unavailable"}
        </span>

      </div>

      {/* Body */}
      <div className="card-body">

        {/* Car Name */}
        <h4 className="fw-bold mb-2">

          {car.brand}

        </h4>

        {/* Category */}
        <p
          className="text-muted"
          style={{
            fontSize: "15px"
          }}
        >
          {car.category}
        </p>

        {/* Price */}
        <div className="d-flex align-items-center mt-3">

          <h5
            className="fw-bold text-success mb-0"
          >

            <FaIndianRupeeSign />

            {car.priceperDay}

          </h5>

          <span className="text-muted ms-1">
            /day
          </span>

        </div>

      </div>

      {/* Details */}
      <ul className="list-group list-group-flush">

        <li className="list-group-item d-flex justify-content-between">

          <span className="text-muted">
            Seating
          </span>

          <span className="fw-semibold">

            <IoPersonSharp className="me-1" />

            {car.seating_capacity}

          </span>

        </li>

        <li className="list-group-item d-flex justify-content-between">

          <span className="text-muted">
            Fuel
          </span>

          <span className="fw-semibold">
            {car.fuel_type}
          </span>

        </li>

        <li className="list-group-item d-flex justify-content-between">

          <span className="text-muted">
            Transmission
          </span>

          <span className="fw-semibold">
            {car.transmission}
          </span>

        </li>

      </ul>

      {/* Button */}
      <div className="p-3">

        <div className="d-grid">

          <button
            className="btn fw-semibold py-2"
            onClick={() =>
              navigate(`/car-detail/${car._id}`)
            }
            style={{
              background: "#111827",
              color: "white",
              borderRadius: "12px"
            }}
          >
            View Details
          </button>

        </div>

      </div>

    </div>

  );
};

export default CarCard;
