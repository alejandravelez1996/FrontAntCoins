const API_URL = "http://localhost:8080/api/gasto";

// NORMALIZAR RESPUESTA
const normalizar = (data) => {

  if (Array.isArray(data)) return data;

  if (data && Array.isArray(data.data)) {
    return data.data;
  }

  if (data && Array.isArray(data.content)) {
    return data.content;
  }

  return [];
};

// CREAR GASTO
export const crearGasto = async (gasto) => {

  console.log("PAYLOAD FINAL:", gasto);

  const response = await fetch(API_URL, {

    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(gasto),
  });

  if (!response.ok) {

    const error = await response.text();

    throw new Error(error);
  }

  return await response.json();
};

// OBTENER GASTOS
export const obtenerGastos = async () => {

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Error obteniendo gastos");
  }

  const raw = await response.json();

  return {
    data: normalizar(raw),
  };
};

// OBTENER GASTOS POR USUARIO
export const obtenerGastosPorUsuario = async (usuarioId) => {

  try {

    const response = await fetch(
      `${API_URL}/usuario/${usuarioId}`
    );

    if (!response.ok) {

      const todos = await obtenerGastos();

      return {
        data: todos.data.filter(
          (g) => g.usuario?.id === usuarioId
        ),
      };
    }

    const raw = await response.json();

    return {
      data: normalizar(raw),
    };

  } catch (error) {

    console.log(error);

    return { data: [] };
  }
};