import { createContext, useContext, useState, useCallback } from "react";
import { obtenerGastos } from "../services/gastoService";

const GastosContext = createContext(null);

export function GastosProvider({ children }) {
  const [gastos, setGastos] = useState([]);

  const cargarGastos = useCallback(async () => {
    try {
      const res = await obtenerGastos();
      setGastos(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.log(error);
      setGastos([]);
    }
  }, []);

  return (
    <GastosContext.Provider value={{ gastos, cargarGastos }}>
      {children}
    </GastosContext.Provider>
  );
}

export function useGastos() {
  return useContext(GastosContext);
}