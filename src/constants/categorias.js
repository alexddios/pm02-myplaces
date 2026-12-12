// Cada categoría tiene su color y su icono (nombres de Ionicons).
// "Otros" sirve también para cualquier categoría que no esté en la lista.
export const CATEGORIAS = {
  Naturaleza: { color: '#2f855a', fondo: '#e3f4ea', icono: 'leaf' },
  Arquitectura: { color: '#b7791f', fondo: '#fbf1dc', icono: 'business' },
  Mar: { color: '#2b6cb0', fondo: '#e2eefb', icono: 'water' },
  Otros: { color: '#6b46c1', fondo: '#efe9fb', icono: 'location' },
};

// Lista de nombres para el formulario, en el mismo orden.
export const NOMBRES_CATEGORIAS = Object.keys(CATEGORIAS);

export function datosCategoria(nombre) {
  return CATEGORIAS[nombre] || CATEGORIAS.Otros;
}
