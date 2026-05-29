export default function SummaryCards({ gastos }) {
  const lista = Array.isArray(gastos) ? gastos : [];

  const total = lista.reduce(
    (acc, g) => acc + (g.monto || 0),
    0
  );

  return (
    <div className="summary">
      <div className="card">
        <h3>Total Gastos</h3>
        <p>${total}</p>
      </div>

      <div className="card">
        <h3>Movimientos</h3>
        <p>{lista.length}</p>
      </div>
    </div>
  );
}