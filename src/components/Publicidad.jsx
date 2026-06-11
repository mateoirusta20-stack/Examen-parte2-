import superman from "../assets/SUPERMAN!.jfif";

function Publicidad() {
  return (
    <aside className="publicidad">

      <h3>PUBLICIDAD</h3>

      <img
        src={superman}
        alt="superman"
        width="150"
      />

      <p>
        Aquí va un avatar
      </p>

    </aside>
  );
}

export default Publicidad;