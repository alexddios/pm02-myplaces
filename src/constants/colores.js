// Paleta común de la app. Si cambias un color aquí, cambia en todas las pantallas.
export const colores = {
  fondo: '#f4f6f8',
  superficie: '#ffffff',
  superficieSuave: '#eef2f5',
  principal: '#0f6e6e',        // verde azulado, el color de la marca
  principalOscuro: '#0b5252',
  principalSuave: '#e0f0ef',
  acento: '#f2994a',           // naranja para la acción principal
  texto: '#14202b',
  textoSuave: '#5b6b78',
  textoTenue: '#8a98a4',
  borde: '#e1e7ec',
  peligro: '#c2410c',
  peligroSuave: '#fdeee6',
  sobrePrincipal: '#ffffff',
};

// Medidas que se repiten: así todas las pantallas tienen el mismo aire.
export const radio = { s: 8, m: 12, l: 18, pildora: 999 };

// Sombra suave para las tarjetas (iOS usa shadow*, Android usa elevation).
export const sombra = {
  shadowColor: '#0b2530',
  shadowOpacity: 0.08,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};
