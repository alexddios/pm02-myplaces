import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colores, radio, sombra } from '../constants/colores';
import { datosCategoria } from '../constants/categorias';
import IconoCategoria from './IconoCategoria';

// Tarjeta de un lugar en la lista. Toda la tarjeta abre el detalle;
// el botón de la papelera lo elimina.
export default function TarjetaLugar({ lugar, eliminarLugar }) {
  const categoria = datosCategoria(lugar.categoria);

  return (
    <View style={styles.tarjeta}>
      {/* En web, <Link asChild> pierde el style en forma de función,
          así que navegamos con router.push para conservar el efecto al pulsar. */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Ver ${lugar.nombre}`}
        onPress={() => router.push({ pathname: '/detall/[id]', params: { id: lugar.id } })}
        style={({ pressed }) => [styles.zona, pressed && styles.pulsado]}
      >
        <IconoCategoria categoria={lugar.categoria} />
        <View style={styles.textos}>
          <Text style={[styles.categoria, { color: categoria.color }]}>{lugar.categoria}</Text>
          <Text style={styles.nombre} numberOfLines={2}>{lugar.nombre}</Text>
          {lugar.descripcion ? (
            <Text style={styles.descripcion} numberOfLines={2}>{lugar.descripcion}</Text>
          ) : null}
        </View>
        <Ionicons name="chevron-forward" size={20} color={colores.textoTenue} />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Eliminar ${lugar.nombre}`}
        hitSlop={8}
        onPress={() => eliminarLugar(lugar.id)}
        style={({ pressed }) => [styles.eliminar, pressed && styles.pulsado]}
      >
        <Ionicons name="trash-outline" size={18} color={colores.peligro} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colores.superficie,
    borderRadius: radio.l,
    paddingRight: 8,
    ...sombra,
  },
  zona: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
  },
  textos: { flex: 1, gap: 2 },
  categoria: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.6 },
  nombre: { fontSize: 17, fontWeight: '700', color: colores.texto },
  descripcion: { fontSize: 14, lineHeight: 19, color: colores.textoSuave },
  eliminar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colores.peligroSuave,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulsado: { opacity: 0.7 },
});
