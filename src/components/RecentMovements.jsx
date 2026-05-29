export default function RecentMovements({ gastos = [] }) {

  // Seguridad extra por si viene algo raro del backend
  const safeGastos = Array.isArray(gastos) ? gastos : [];

  // Últimos 5 movimientos
  const ultimos = safeGastos.slice(-5);

  return (
    <div className="movements">

      <h2>Últimos movimientos</h2>

      {ultimos.length === 0 ? (
        <p className="empty">No hay movimientos aún</p>
      ) : (
        ultimos.map((g) => (
          <div className="move" key={g.id}>
            <span>{g.descripcion}</span>

            <span className="amount">
              -${Number(g.monto || 0).toLocaleString()}
            </span>
          </div>
        ))
      )}

    </div>
  );
}