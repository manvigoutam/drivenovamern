const Banner = () => {
  return (
    <section className="owner-cta mt-5">
      <div className="container d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3">
        <div>
          <h2>Own a car?</h2>
          <p>Add it to DriveNova and manage bookings from your owner dashboard.</p>
        </div>
        <a className="btn btn-dark px-4" href="/owner/addcar">
          List your car
        </a>
      </div>
    </section>
  );
};

export default Banner;
