import { useNavigate } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar({ usuario }) {

  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.removeItem("usuario");
    navigate("/login", { replace: true });
  };

  return (
    <header className="navbar">

      {/* LOGO */}
      <div className="logo" onClick={() => navigate("/")}>
        🐜 AntCoins
      </div>

      {/* MENÚ */}
      <nav className="menu">

        <button onClick={() => navigate("/")}>Dashboard</button>

        <button onClick={() => navigate("/nuevogasto")}>
          Nuevo Gasto
        </button>

        <button onClick={() => navigate("/estadisticas")}>
          Estadísticas
        </button>

        <button onClick={() => navigate("/historial")}>
          Historial
        </button>

      </nav>

      {/* USUARIO */}
      <div className="user-section">

        <span className="username">
          {usuario?.nombre}
        </span>

        <button className="logout" onClick={cerrarSesion}>
          Salir
        </button>

      </div>

    </header>
  );
}