import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Estadisticas from "./pages/Estadisticas";
import NuevoGasto from "./pages/NuevoGasto";
import HistorialGasto from "./pages/HistorialGasto";

export default function App() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Register />} />

      <Route path="/" element={<Dashboard />} />
      <Route path="/nuevogasto" element={<NuevoGasto />} />
      <Route path="/estadisticas" element={<Estadisticas />} />
      <Route path="/historial" element={<HistorialGasto />} />

    </Routes>
  );
}