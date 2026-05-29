const API_URL = "http://localhost:8080/api/v1/usuarios";

// Extrae el objeto usuario de cualquier forma que devuelva el backend
const extraerUsuario = (data) => {
  if (!data) return null;
  // Si viene envuelto en { data: {...} }
  if (data.data && typeof data.data === "object" && !Array.isArray(data.data))
    return data.data;
  // Si viene como array, toma el primero
  if (Array.isArray(data)) return data[0] ?? null;
  // Si viene directo como objeto plano con id
  if (data.id) return data;
  return null;
};

// CREAR USUARIO
export const crearUsuario = async (usuario) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(usuario),
  });

  if (!response.ok) {
    throw new Error(`Error al crear usuario: ${response.status}`);
  }

  const raw = await response.json();
  return extraerUsuario(raw);
};

// LISTAR USUARIOS
export const obtenerUsuarios = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Error al obtener usuarios: ${response.status}`);
  }

  return await response.json();
};

// BUSCAR POR EMAIL — siempre devuelve el objeto usuario o null
export const buscarUsuarioPorEmail = async (email) => {
  const response = await fetch(`${API_URL}/email/${email}`);

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error(`Error al buscar usuario: ${response.status}`);
  }

  const raw = await response.json();
  return extraerUsuario(raw);
};