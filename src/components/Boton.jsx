import { Pressable, StyleSheet, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colores, radio } from '../constants/colores';

// Botón común de la app.
// tipo: 'principal' (naranja, la acción importante), 'secundario' (con borde),
//       'suave' (fondo claro) o 'peligro' (para borrar).
export default function Boton({ titulo, onPress, tipo = 'principal', icono, deshabilitado = false, estilo, etiqueta }) {
  const t = TIPOS[tipo];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiqueta || titulo}
      accessibilityState={{ disabled: deshabilitado }}
      disabled={deshabilitado}
      onPress={onPress}
      style={({ pressed }) => [
        styles.boton,
        t.boton,
        pressed && styles.pulsado,
        deshabilitado && styles.deshabilitado,
        estilo,
      ]}
    >
      {icono && <Ionicons name={icono} size={19} color={t.color} />}
      <Text style={[styles.texto, { color: t.color }]}>{titulo}</Text>
    </Pressable>
  );
}

const TIPOS = {
  principal: { boton: { backgroundColor: colores.acento }, color: colores.sobrePrincipal },
  secundario: {
    boton: { backgroundColor: colores.superficie, borderWidth: 1.5, borderColor: colores.principal },
    color: colores.principal,
  },
  suave: { boton: { backgroundColor: colores.principalSuave }, color: colores.principal },
  peligro: {
    boton: { backgroundColor: colores.superficie, borderWidth: 1.5, borderColor: colores.peligro },
    color: colores.peligro,
  },
};

const styles = StyleSheet.create({
  boton: {
    flexDirection: 'row',
    gap: 8,
    minHeight: 50,
    paddingHorizontal: 20,
    borderRadius: radio.pildora,
    justifyContent: 'center',
    alignItems: 'center',
  },
  texto: { fontSize: 16, fontWeight: '700' },
  pulsado: { opacity: 0.75, transform: [{ scale: 0.98 }] },
  deshabilitado: { opacity: 0.45 },
});
