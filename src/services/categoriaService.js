export const obtenerCategorias = async () => {

  const response = await fetch(
    "http://localhost:8080/api/v1/categorias"
  );

  const data = await response.json();

  return data;
};