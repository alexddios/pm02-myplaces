import { StyleSheet, Text, View } from 'react-native';
import { useNetInfo } from '@react-native-community/netinfo';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colores, radio } from '../constants/colores';

// Traduce el tipo de red que da NetInfo (en inglés) a un texto y un icono.
function datosRed(tipo) {
  if (tipo === 'wifi') return { nombre: 'wifi', icono: 'wifi' };
  if (tipo === 'cellular') return { nombre: 'datos móviles', icono: 'cellular' };
  if (tipo === 'ethernet') return { nombre: 'cable', icono: 'git-network' };
  return { nombre: null, icono: 'globe-outline' }; // tipo desconocido (por ejemplo, en la web)
}

// Etiqueta que muestra si hay conexión y de qué tipo. Se actualiza sola al cambiar la red.
// "claro" es para ponerla encima del color principal (la cabecera de la home).
export default function EstadoConexion({ claro = false }) {
  const red = useNetInfo();

  // Al arrancar isConnected vale null (aún no se sabe): solo es "sin red" si es false.
  const sinConexion = red.isConnected === false;
  const datos = datosRed(red.type);
  const color = sinConexion || claro ? colores.sobrePrincipal : colores.principal;

  return (
    <View style={[styles.etiqueta, claro && styles.etiquetaClara, sinConexion && styles.sinRed]}>
      <View style={[styles.punto, sinConexion && styles.puntoSinRed]} />
      <Ionicons name={sinConexion ? 'cloud-offline' : datos.icono} size={14} color={color} />
      <Text style={[styles.texto, { color }]}>
        {sinConexion ? 'Sin conexión' : datos.nombre ? `Conectado · ${datos.nombre}` : 'Conectado'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  etiqueta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: colores.principalSuave,
    borderRadius: radio.pildora,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  etiquetaClara: { backgroundColor: 'rgba(255,255,255,0.16)' },
  sinRed: { backgroundColor: colores.peligro },
  punto: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#34d399' },
  puntoSinRed: { backgroundColor: colores.sobrePrincipal },
  texto: { fontSize: 13, fontWeight: '600' },
});
