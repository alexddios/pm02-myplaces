import { router, Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useLugares } from '../../context/lugares';
import { colores, radio, sombra } from '../../constants/colores';
import { datosCategoria } from '../../constants/categorias';
import Boton from '../../components/Boton';

export default function Detall() {
  const { id } = useLocalSearchParams();
  const { lugares, eliminarLugar } = useLugares();
  const lugar = lugares.find((/** @type {{ id: string }} */ lugar) => lugar.id === id);
  const categoria = datosCategoria(lugar ? lugar.categoria : 'Otros');

  function volver() {
    // Un enlace directo puede abrir el detalle sin pasar por la home.
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  function eliminar() {
    eliminarLugar(lugar.id);
    volver();
  }

  return (
    <SafeAreaView style={styles.pantalla} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: lugar ? lugar.nombre : 'Lugar no encontrado' }} />
      <ScrollView contentContainerStyle={styles.contenido}>
        {/* Bloque de cabecera con el color de la categoría: icono, categoría y nombre. */}
        <View style={[styles.cabecera, { backgroundColor: lugar ? categoria.color : colores.textoSuave }]}>
          <View style={styles.icono}>
            <Ionicons name={lugar ? categoria.icono : 'help'} size={30} color={lugar ? categoria.color : colores.textoSuave} />
          </View>
          <Text style={styles.etiqueta}>{lugar ? lugar.categoria : 'No disponible'}</Text>
          <Text style={styles.titulo}>{lugar ? lugar.nombre : 'Lugar no encontrado'}</Text>
        </View>

        <View style={styles.tarjeta}>
          <View style={styles.subtituloFila}>
            <Ionicons name="document-text-outline" size={18} color={colores.principal} />
            <Text style={styles.subtitulo}>Descripción</Text>
          </View>
          <Text style={styles.descripcion}>
            {lugar
              ? lugar.descripcion || 'Este lugar no tiene descripción.'
              : 'No existe un lugar con este identificador. Vuelve a la lista para elegir otro.'}
          </Text>
        </View>

        <View style={styles.acciones}>
          <Boton titulo="Volver" icono="arrow-back" tipo="secundario" onPress={volver} estilo={styles.accion} />
          {lugar && (
            <Boton titulo="Eliminar" icono="trash-outline" tipo="peligro" onPress={eliminar} estilo={styles.accion} />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: {
    padding: 20,
    gap: 16,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  cabecera: {
    borderRadius: 24,
    padding: 24,
    gap: 6,
    ...sombra,
  },
  icono: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colores.superficie,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  etiqueta: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: 'rgba(255,255,255,0.85)',
  },
  titulo: { fontSize: 28, fontWeight: '800', color: colores.sobrePrincipal },
  tarjeta: {
    backgroundColor: colores.superficie,
    borderRadius: radio.l,
    padding: 20,
    gap: 10,
    ...sombra,
  },
  subtituloFila: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  subtitulo: { fontSize: 15, fontWeight: '700', color: colores.principal },
  descripcion: { fontSize: 17, lineHeight: 26, color: colores.textoSuave },
  acciones: { flexDirection: 'row', gap: 10 },
  accion: { flex: 1 },
});
