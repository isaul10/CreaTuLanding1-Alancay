import { Routes, Route } from "react-router-dom";
import BarraNavegacion from "./components/BarraNavegacion";
import ContenedorListaProductos from "./components/ContenedorListaProductos";

export default function App() {
  return (
    <>
      <BarraNavegacion />

      <Routes>
        <Route
          path="/"
          element={<ContenedorListaProductos mensaje="¡Bienvenido al inicio!" />}
        />

        <Route
          path="/productos"
          element={<ContenedorListaProductos mensaje="Estos son nuestros productos" />}
        />

        <Route
          path="/contacto"
          element={<ContenedorListaProductos mensaje="Contactate con nosotros" />}
        />
      </Routes>
    </>
  );
}
