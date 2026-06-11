import img1 from "../assets/MUNDIAAAAL.jfif";
import img2 from "../assets/MUNDIAAAL.jfif";
import img3 from "../assets/MUNDIAAL.jfif";
import img4 from "../assets/MUNDIAL.jfif";
import img5 from "../assets/MUNDIAL.jfif";

function Bienvenida() {
  return (
    <>
      <h2>Bienvenida</h2>

      <div
        id="carouselExample"
        className="carousel slide"
      >
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img src={img1} className="d-block w-100" alt="" />
          </div>

          <div className="carousel-item">
            <img src={img2} className="d-block w-100" alt="" />
          </div>

          <div className="carousel-item">
            <img src={img3} className="d-block w-100" alt="" />
          </div>

          <div className="carousel-item">
            <img src={img4} className="d-block w-100" alt="" />
          </div>

          <div className="carousel-item">
            <img src={img5} className="d-block w-100" alt="" />
          </div>

        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>
    </>
  );
}

export default Bienvenida;