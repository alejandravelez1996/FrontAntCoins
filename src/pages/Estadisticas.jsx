import Navbar from "../components/Navbar.jsx";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
 Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

import { useGastos } from "../context/GastosContext.jsx";

import "../styles/estadisticas.css";

const COLORS = [
  "#1d64e6",
  "#27ae60",
  "#f39c12",
  "#e74c3c",
  "#8e44ad"
];

export default function Estadisticas() {

  const usuario = JSON.parse(
    localStorage.getItem("usuario")
  );

  const { gastos } = useGastos();

  console.log("GASTOS:", gastos);

  // TOTAL
  const total = gastos.reduce(
    (acc, g) => acc + (g.monto || 0),
    0
  );

  // METODOS DE PAGO
  const metodoPagoData = Object.values(

    gastos.reduce((acc, gasto) => {

      const metodo =
        gasto.metodoPago || "OTRO";

      if (!acc[metodo]) {

        acc[metodo] = {
          metodo,
          total: 0
        };
      }

      acc[metodo].total += gasto.monto;

      return acc;

    }, {})
  );

  // CATEGORIAS
  const categoriaData = Object.values(

    gastos.reduce((acc, gasto) => {

      const categoria =
        gasto.categoria?.nombre ||
        "Sin categoría";

      if (!acc[categoria]) {

        acc[categoria] = {
          name: categoria,
          value: 0
        };
      }

      acc[categoria].value += gasto.monto;

      return acc;

    }, {})
  );

  return (

    <div className="stats-page">

      <Navbar usuario={usuario} />

      <div className="stats-wrapper">

        <h1 className="titulo">
          Estadísticas
        </h1>

        {/* TARJETAS */}
        <div className="stats-cards">

          <div className="stats-card">

            <h3>Total Gastado</h3>

            <p>
              ${total.toLocaleString()}
            </p>

          </div>

          <div className="stats-card">

            <h3>Movimientos</h3>

            <p>
              {gastos.length}
            </p>

          </div>

        </div>

        {/* GRAFICAS */}
        <div className="grid-graficas">

          {/* TORTA */}
          <div className="card-grafica">

            <h2>
              Gastos por categoría
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >

              <PieChart>

                <Pie
                  data={categoriaData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                >

                  {
                    categoriaData.map(
                      (_, index) => (

                        <Cell
                          key={index}
                          fill={
                            COLORS[
                              index %
                              COLORS.length
                            ]
                          }
                        />
                      )
                    )
                  }

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

          {/* BARRAS */}
          <div className="card-grafica">

            <h2>
              Métodos de pago
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >

              <BarChart
                data={metodoPagoData}
              >

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="metodo" />

                <YAxis />

                <Tooltip />

                <Bar dataKey="total" />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* TABLA */}
        <div className="tabla-container">

          <h2>
            Últimos gastos
          </h2>

          <table>

            <thead>

              <tr>

                <th>Descripción</th>
                <th>Monto</th>
                <th>Método</th>
                <th>Categoría</th>

              </tr>

            </thead>

            <tbody>

              {
                gastos.map((g) => (

                  <tr key={g.id}>

                    <td>
                      {g.descripcion}
                    </td>

                    <td>
                      ${g.monto}
                    </td>

                    <td>
                      {g.metodoPago}
                    </td>

                    <td>
                      {g.categoria?.nombre}
                    </td>

                  </tr>
                ))
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}