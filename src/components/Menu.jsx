import { Link } from "react-router-dom";

function Menu() {
  return (
    <aside className="menu">

      <h3>MENU</h3>

      <Link to="/">
        BIENVENIDA
      </Link>

      <br />
      <br />

      <Link to="/perfil">
        PERFIL
      </Link>

    </aside>
  );
}

export default Menu;