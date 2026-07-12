import { useEffect, useState } from "react";
import CarCard from "./CarCard";
import { useNavigate } from "react-router-dom";
import Title from "./Title";
import { apiRequest } from "../utils/api";

const FeaturedSection = () => {

  const navigate = useNavigate();
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const loadCars = async () => {
      try {
        const data = await apiRequest("/cars");
        setCars((data.cars || []).slice(0, 6));
      } catch (error) {
        console.error(error.message);
      }
    };

    loadCars();
  }, []);

  return (

    <div className="container py-5">

      {/* Title */}
      <div className="text-center mb-5">

        <Title
          title="Featured Vehicles"
          subtitle="Explore our premium collection of luxury and everyday vehicles for your next journey"
        />

      </div>

      {/* Cards */}
      <div className="row gy-4">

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

      {cars.length === 0 && (
        <p className="text-center text-muted mb-0">
          No cars listed yet. Add cars from the owner dashboard.
        </p>
      )}

      {/* Button */}
      <div className="mt-5">

        <div className="d-flex justify-content-center">

          <button
            className="btn px-4 py-3 fw-semibold"
            onClick={() => navigate('/cars')}
            style={{
              background: "#111827",
              color: "white",
              borderRadius: "12px",
              transition: "0.3s"
            }}
          >
            Explore All Cars →
          </button>

        </div>

      </div>

    </div>

  );
};

export default FeaturedSection;
