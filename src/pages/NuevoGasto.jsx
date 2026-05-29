import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import { crearGasto } from "../services/gastoService";
import { useGastos } from "../context/GastosContext.jsx";
import "../styles/nuevoGasto.css";

export default function NuevoGasto() {
  const navigate = useNavigate();
  const { cargarGastos } = useGastos();

  const usuario = JSON.parse(localStorage.getItem("usuario"));

  const [formulario, setFormulario] = useState({
    descripcion: "",
    monto: "",
    categoriaId: 1,
    comercioId: 1,
    metodoPago: "TARJETA",
    tipo: "FIJO",
  });

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const payload = {

  descripcion: formulario.descripcion,

  monto: Number(formulario.monto),

  fecha: new Date()
    .toISOString()
    .split("T")[0],

  estado: "ACTIVO",

  categoria: {
    id: Number(formulario.categoriaId)
  },

  comercio: {
    id: Number(formulario.comercioId)
  },

  usuario: {
    id: usuario.id
  },

  metodoPago: formulario.metodoPago,

  tipo: formulario.tipo
};
      await crearGasto(payload);
      await cargarGastos();

      alert("Gasto guardado");

      setFormulario({
        descripcion: "",
        monto: "",
        categoriaId: 1,
        comercioId: 1,
        metodoPago: "TARJETA",
        tipo: "FIJO",
      });

      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Error al guardar");
    }
  };

  return (
    <div className="ng-page">
      <Navbar usuario={usuario} />

      <div className="ng-container">
        <div className="ng-card">
          <h2>Nuevo Gasto</h2>

          <form onSubmit={handleSubmit}>
            <label>Descripción</label>
            <input
              name="descripcion"
              value={formulario.descripcion}
              onChange={handleChange}
            />

            <label>Monto</label>
            <input
              type="number"
              name="monto"
              value={formulario.monto}
              onChange={handleChange}
            />

            <label>Categoría</label>
            <select name="categoriaId" onChange={handleChange}>
              <option value={1}>Comida</option>
              <option value={2}>Transporte</option>
            </select>

            <label>Comercio</label>
            <select name="comercioId" onChange={handleChange}>
              <option value={1}>Supermercado</option>
              <option value={2}>Tienda</option>
            </select>

            <label>Método Pago</label>
            <select name="metodoPago" onChange={handleChange}>
              <option value="TARJETA">Tarjeta</option>
              <option value="EFECTIVO">Efectivo</option>
            </select>

            <label>Tipo</label>
            <select name="tipo" onChange={handleChange}>
              <option value="FIJO">Fijo</option>
              <option value="VARIABLE">Variable</option>
            </select>

            <button type="submit">Guardar</button>
          </form>
        </div>
      </div>
    </div>
  );
}