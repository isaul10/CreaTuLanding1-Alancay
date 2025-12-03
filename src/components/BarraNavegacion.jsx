import { Link } from "react-router-dom";
import CarritoWidget from "./CarritoWidget";

export default function BarraNavegacion() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#222",
        color: "white",
      }}
    >
      <h2>MiTienda</h2>

      <ul style={{ display: "flex", listStyle: "none", gap: "20px" }}>
        <li><Link to="/" style={{ color: "white", textDecoration: "none" }}>Inicio</Link></li>
        <li><Link to="/productos" style={{ color: "white", textDecoration: "none" }}>Productos</Link></li>
        <li><Link to="/contacto" style={{ color: "white", textDecoration: "none" }}>Contacto</Link></li>
      </ul>

      <CarritoWidget />
    </nav>
  );
}
