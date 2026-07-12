import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { citylist } from "../assets/assets";

const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(pickupLocation ? `/cars?location=${encodeURIComponent(pickupLocation)}` : "/cars");
  };

  return (
    <section className="hero-simple">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6">
            <span className="eyebrow">Easy Car Rental</span>
            <h1 className="hero-title">Rent the right car for your next trip</h1>
            <p className="hero-copy">
              Browse available cars, book your dates, and manage everything from one simple dashboard.
            </p>

            <form className="search-panel" onSubmit={handleSearch}>
              <div className="row gy-3">
                <div className="col-lg-12">
                  <label className="fw-semibold mb-2">Pickup Location</label>
                  <select
                    className="form-select py-3"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                  >
                    <option value="">All locations</option>
                    {citylist.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-lg-6">
                  <label className="fw-semibold mb-2">Pickup Date</label>
                  <input type="date" className="form-control py-3" />
                </div>

                <div className="col-lg-6">
                  <label className="fw-semibold mb-2">Return Date</label>
                  <input type="date" className="form-control py-3" />
                </div>

                <div className="col-lg-12 d-grid">
                  <button className="btn btn-success py-3 fw-semibold" type="submit">
                    Search Cars
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop"
              alt="Sports car available for rent"
              className="img-fluid hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
