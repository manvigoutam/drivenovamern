import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaSquareWhatsapp } from "react-icons/fa6";
import { FaSquareXTwitter } from "react-icons/fa6";

const Footer = () => {

  return (
    <>

      <div
        className="text-white pt-5 pb-3 mt-5"
        style={{
          background: "linear-gradient(to right, #111827, #1f2937)"
        }}
      >

        <div className="container">

          <div className="row gy-4">

            {/* Logo & About */}
            <div className="col-lg-4">

              <h3 className="fw-bold mb-3">
                Drive<span className="text-success">Nova</span>
              </h3>

              <p
                className="text-light"
                style={{
                  lineHeight: "28px",
                  color: "#d1d5db"
                }}
              >
                Premium car rental services with a wide selection
                of luxury and everyday vehicles for all your
                driving needs.
              </p>

              {/* Social Icons */}
              <div className="d-flex gap-3 mt-4">

                <FaFacebookSquare
                  className="fs-3"
                  style={{ cursor: "pointer", color: "#1877F2" }}
                />

                <FaSquareInstagram
                  className="fs-3"
                  style={{ cursor: "pointer", color: "#E4405F" }}
                />

                <FaSquareWhatsapp
                  className="fs-3"
                  style={{ cursor: "pointer", color: "#25D366" }}
                />

                <FaSquareXTwitter
                  className="fs-3"
                  style={{ cursor: "pointer", color: "#ffffff" }}
                />

              </div>

            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6">

              <h5 className="fw-bold mb-3 text-success">
                Quick Links
              </h5>

              <p className="footer-link">Home</p>
              <p className="footer-link">Browse Cars</p>
              <p className="footer-link">About Us</p>
              <p className="footer-link">Contact</p>

            </div>

            {/* Resources */}
            <div className="col-lg-3 col-md-6">

              <h5 className="fw-bold mb-3 text-success">
                Resources
              </h5>

              <p className="footer-link">Help Center</p>
              <p className="footer-link">Terms of Service</p>
              <p className="footer-link">Privacy Policy</p>
              <p className="footer-link">Insurance</p>

            </div>

            {/* Contact */}
            <div className="col-lg-3">

              <h5 className="fw-bold mb-3 text-success">
                Contact
              </h5>

              <p className="footer-link">
                1234, Phase 8
              </p>

              <p className="footer-link">
                Mohali, Punjab
              </p>

              <p className="footer-link">
                +91 9876543210
              </p>

              <p className="footer-link">
                info@drivenova.com
              </p>

            </div>

          </div>

          {/* Divider */}
          <hr
            className="my-4"
            style={{ borderColor: "#4b5563" }}
          />

          {/* Copyright */}
          <div className="text-center">

            <p
              className="mb-0"
              style={{ color: "#d1d5db" }}
            >
              © 2026 DriveNova. All Rights Reserved.
            </p>

          </div>

        </div>

      </div>

    </>
  );
};

export default Footer;
