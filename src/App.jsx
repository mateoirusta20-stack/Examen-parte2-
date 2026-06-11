import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import Menu from "./components/Menu";
import Publicidad from "./components/Publicidad";

import Bienvenida from "./pages/Bienvenida";
import Perfil from "./pages/Perfil";

function App() {
  return (
    <BrowserRouter>

      <div className="contenedor">

        <header>
          EXAMEN FINAL DE MATEO IRUSTA (parte 2)
        </header>

        <main>

          <Menu />

          <section className="contenido">

            <Routes>
              <Route path="/" element={<Bienvenida />} />
              <Route path="/perfil" element={<Perfil />} />
            </Routes>

          </section>

          <Publicidad />

        </main>

        <footer>
          Diseñado por: Mateo Irusta, 2026
        </footer>

      </div>

    </BrowserRouter>
  );
}

export default App;