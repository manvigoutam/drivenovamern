import { testimonials } from "../assets/assets";
import { FaStar } from "react-icons/fa";

const Testimonial = () => {

    return (
        <div className="testimonial-section py-5">

            <div className="container">

                {/* Heading */}
                <div className="text-center mb-5">
                    <h6 className="text-danger fw-bold text-uppercase">
                        Testimonials
                    </h6>

                    <h2 className="fw-bold display-6">
                        What Our Customers Say
                    </h2>

                    <p className="text-muted">
                        Trusted by hundreds of happy customers across India.
                    </p>
                </div>

                {/* Cards */}
                <div className="row g-4">

                    {
                        testimonials.map((data) => {
                            return (
                                <div className="col-md-6 col-lg-3" key={data._id}>

                                    <div className="testimonial-card h-100">

                                        {/* Image */}
                                        <div className="testimonial-img-wrapper">
                                            <img
                                                src={data.image}
                                                alt={data.name}
                                                className="testimonial-img"
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="p-4 text-center d-flex flex-column">

                                            <h5 className="fw-bold mb-1">
                                                {data.name}
                                            </h5>

                                            {/* Stars */}
                                            <div className="mb-3 text-warning">
                                                {
                                                    [...Array(data.rating)].map((_, i) => (
                                                        <FaStar key={i} />
                                                    ))
                                                }
                                            </div>

                                            {/* Comment */}
                                            <p className="text-muted small flex-grow-1">
                                                “{data.comment}”
                                            </p>

                                            <hr />

                                            <p className="fw-semibold mb-0">
                                                Rating :
                                                <span className="text-danger ms-1">
                                                    {data.rating}/5
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    }

                </div>
            </div>
        </div>
    );
};

export default Testimonial;