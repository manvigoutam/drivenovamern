const Newsletter = () => {

  return (
    <>

      <div className="container py-5">

        <div
          className="text-center p-5 shadow-sm"
          style={{
            background: "linear-gradient(to right, #111827, #1f2937)",
            borderRadius: "25px",
            color: "white"
          }}
        >

          {/* Heading */}
          <h2
            className="fw-bold mb-3"
            style={{
              fontSize: "2.2rem"
            }}
          >
            Never Miss A Deal 🚗
          </h2>

          {/* Subtitle */}
          <p
            className="mx-auto mb-4"
            style={{
              maxWidth: "600px",
              color: "#d1d5db",
              lineHeight: "28px"
            }}
          >
            Subscribe to receive exclusive offers,
            latest arrivals, premium car updates
            and special discounts directly in your inbox.
          </p>

          {/* Form */}
          <form>

            <div className="row justify-content-center gy-3">

              {/* Input */}
              <div className="col-lg-5 col-md-8">

                <input
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="form-control py-3 border-0 shadow-sm"
                  style={{
                    borderRadius: "12px"
                  }}
                />

              </div>

              {/* Button */}
              <div className="col-lg-2 col-md-4">

                <div className="d-grid">

                  <button
                    className="btn py-3 fw-semibold"
                    type="button"
                    style={{
                      background: "#22c55e",
                      color: "white",
                      borderRadius: "12px"
                    }}
                  >
                    Subscribe
                  </button>

                </div>

              </div>

            </div>

          </form>

        </div>

      </div>

    </>
  );
};

export default Newsletter;