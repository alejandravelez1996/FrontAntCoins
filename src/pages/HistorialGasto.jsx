import { useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import { useGastos } from "../context/GastosContext.jsx";

export default function HistorialGasto() {

  const { gastos, cargarGastos } = useGastos();

  const usuario = JSON.parse(
    localStorage.getItem("usuario")
  );

  useEffect(() => {
    cargarGastos();
  }, []);

  return (

    <div>

      <Navbar usuario={usuario} />

      <div className="container">

        <h2>Historial de Gastos</h2>

        {gastos.length === 0 ? (

          <p>No hay gastos registrados.</p>

        ) : (

          gastos.map((g) => (

            <div
              key={g.id}
              className="card"
            >

              <p>
                <strong>Descripción:</strong>
                {" "}
                {g.descripcion}
              </p>

              <p>
                <strong>Monto:</strong>
                {" "}
                ${g.monto}
              </p>

              <p>
                <strong>Fecha:</strong>
                {" "}
                {g.fecha}
              </p>

            </div>
          ))
        )}

      </div>

    </div>
  );
}