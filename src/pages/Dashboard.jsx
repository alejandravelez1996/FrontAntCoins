import { useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import SummaryCards from "../components/SummaryCards.jsx";
import RecentMovements from "../components/RecentMovements.jsx";
import { useGastos } from "../context/GastosContext.jsx";
import "../styles/dashboard.css";

export default function Dashboard() {

  const { gastos, cargarGastos } = useGastos();

  // OBTENER USUARIO DEL LOCAL STORAGE
  const usuario = JSON.parse(
    localStorage.getItem("usuario")
  );

  // CARGAR GASTOS AL ENTRAR
  useEffect(() => {

    cargarGastos();

  }, []);

  // TOTAL DE GASTOS
  const total = gastos.reduce(

    (acc, g) => acc + (g.monto || 0),

    0
  );

  return (

    <div className="app">

      {/* NAVBAR */}
      <Navbar usuario={usuario} />

      <div className="container">

        {/* HEADER */}
        <div className="header">

          <div>

            <h2>
              Dashboard
            </h2>

            <p className="subtitle">
              Control de gastos personales
            </p>

          </div>

        </div>

        {/* BALANCE */}
        <div className="balance">

          <span>
            Total gastado
          </span>

          <h1>
            ${total.toLocaleString()}
          </h1>

        </div>

        {/* GRID */}
        <div className="grid">

          {/* TARJETAS */}
          <div className="card">

            <SummaryCards gastos={gastos} />

          </div>

          {/* MOVIMIENTOS */}
          <div className="card">

            <RecentMovements gastos={gastos} />

          </div>

        </div>

      </div>

    </div>
  );
}