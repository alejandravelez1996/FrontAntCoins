import { Link } from "react-router-dom";
import "./sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>💰 AntCoins</h2>

      <Link to="/">🏠 Inicio</Link>
      <Link to="/nuevogasto">➕ Nuevo gasto</Link>
      <Link to="/estadisticas">📊 Estadísticas</Link>
      <Link to="/historialdegasto">📜 Historial</Link>
    </div>
  );
}