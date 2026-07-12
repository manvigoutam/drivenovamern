import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Title from "../components/Title";
import CarCard from "../components/CarCard";
import { CiSearch } from "react-icons/ci";
import { apiRequest } from "../utils/api";

const Cars = () => {

  const [input, setInput] = useState('');
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();

  const fetchCars = async (search = "", location = "") => {
    try {
      setLoading(true);
      setError("");
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (location) params.set("location", location);
      const query = params.toString() ? `?${params.toString()}` : "";
      const data = await apiRequest(`/cars${query}`);
      setCars(data.cars || []);
    } catch (error) {
      console.error(error.message);
      setError(error.message);
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars("", searchParams.get("location") || "");
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCars(input.trim(), searchParams.get("location") || "");
  };

  return (
    <>

      <div className="container py-5">

        {/* Title */}
        <div className="text-center mb-5">

          <Title
            title="Available Cars"
            subtitle="Browse our collection of premium and luxury vehicles for your next journey"
          />

        </div>

        {/* Search Section */}
        <div
          className="shadow-sm p-4 mb-5"
          style={{
            borderRadius: "18px",
            background: "#f8fafc",
            border: "1px solid #e5e7eb"
          }}
        >

          <form onSubmit={handleSearch}>

            <div className="row align-items-center gy-3">

              {/* Input */}
              <div className="col-lg-10">

                <div className="position-relative">

                  <input
                    type="text"
                    className="form-control py-3 ps-5 border-0 shadow-sm"
                    placeholder="Search by brand, model or features"
                    onChange={(e) => setInput(e.target.value)}
                    value={input}
                    style={{
                      borderRadius: "12px",
                      background: "#ffffff"
                    }}
                  />

                  <CiSearch
                    className="position-absolute text-muted"
                    style={{
                      top: "50%",
                      left: "15px",
                      transform: "translateY(-50%)",
                      fontSize: "22px"
                    }}
                  />

                </div>

              </div>

              {/* Button */}
              <div className="col-lg-2">

                <div className="d-grid">

                  <button
                    className="btn py-3 fw-semibold"
                    style={{
                      background: "#111827",
                      color: "white",
                      borderRadius: "12px"
                    }}
                  >
                    Search
                  </button>

                </div>

              </div>

            </div>

          </form>

        </div>

        {/* Cars Count */}
        <div className="d-flex justify-content-between align-items-center mb-4">

          <h5 className="fw-bold mb-0">
            Available Cars
          </h5>

          <span
            className="px-3 py-2"
            style={{
              background: "#dcfce7",
              color: "#15803d",
              borderRadius: "30px",
              fontWeight: "600"
            }}
          >
            {cars.length} Cars
          </span>

        </div>

        {/* Cars */}
        <div className="row gy-4">
          {loading && <p className="text-center text-muted">Loading cars...</p>}
          {error && <div className="alert alert-danger">{error}</div>}

          {
            cars.map((car) => (

              <div
                key={car._id}
                className="col-lg-4 col-md-6"
              >

                <div
                  className="h-100"
                  style={{
                    transition: "0.3s"
                  }}
                >

                  <CarCard car={car} />

                </div>

              </div>

            ))
          }

        </div>

        {!loading && !error && cars.length === 0 && (
          <p className="text-center text-muted">No cars found.</p>
        )}

      </div>

    </>
  );
};

export default Cars;
