import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useLugares } from '../context/lugares';
import { colores, radio } from '../constants/colores';
import TarjetaLugar from '../components/TarjetaLugar';
import EstadoConexion from '../components/EstadoConexion';
import Boton from '../components/Boton';

export default function Home() {
  const { lugares, eliminarLugar } = useLugares();

  // "1 lugar guardado" / "3 lugares guardados"
  const resumen = lugares.length === 1 ? '1 lugar guardado' : `${lugares.length} lugares guardados`;

  return (
    <View style={styles.pantalla}>
      {/* Cabecera grande con el color de la marca. SafeAreaView la separa de la barra de estado. */}
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.cabecera}>
        <View style={styles.cabeceraContenido}>
          <View style={styles.marca}>
            <View style={styles.logo}>
              <Ionicons name="location" size={18} color={colores.principal} />
            </View>
            <Text style={styles.nombreApp}>MyPlaces</Text>
          </View>
          <Text style={styles.titulo}>Mis lugares</Text>
          <Text style={styles.descripcion}>
            Guarda los sitios que te gustan y vuelve a ellos cuando quieras.
          </Text>
          <EstadoConexion claro />
        </View>
      </SafeAreaView>

      <SafeAreaView style={styles.cuerpo} edges={['bottom', 'left', 'right']}>
        <FlatList
          data={lugares}
          keyExtractor={(lugar) => lugar.id}
          contentContainerStyle={styles.lista}
          ListHeaderComponent={
            <View style={styles.introduccion}>
              {/* Las dos acciones en la misma fila: la principal rellena, la otra suave. */}
              <View style={styles.acciones}>
                <Boton
                  titulo="Añadir lugar"
                  icono="add"
                  onPress={() => router.push('/nuevo-lugar')}
                  estilo={styles.accion}
                />
                <Boton
                  titulo="Descubrir"
                  icono="compass-outline"
                  tipo="secundario"
                  onPress={() => router.push('/descubrir')}
                  estilo={styles.accion}
                />
              </View>
              <Text style={styles.seccion}>{resumen}</Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.vacio}>
              <View style={styles.iconoVacio}>
                <Ionicons name="map-outline" size={30} color={colores.principal} />
              </View>
              <Text style={styles.tituloVacio}>Todavía no tienes lugares</Text>
              <Text style={styles.textoVacio}>Pulsa «Añadir lugar» para crear el primero</Text>
            </View>
          }
          renderItem={({ item: lugar }) => <TarjetaLugar lugar={lugar} eliminarLugar={eliminarLugar} />}
        />
      </SafeAreaView>
    </View>
  );
}

const ANCHO_MAXIMO = 640;

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  cabecera: {
    backgroundColor: colores.principal,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  cabeceraContenido: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 26,
    gap: 8,
    width: '100%',
    maxWidth: ANCHO_MAXIMO,
    alignSelf: 'center',
  },
  marca: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  logo: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: colores.sobrePrincipal,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nombreApp: { fontSize: 16, fontWeight: '800', color: colores.sobrePrincipal, letterSpacing: 0.3 },
  titulo: { fontSize: 32, fontWeight: '800', color: colores.sobrePrincipal },
  descripcion: { fontSize: 16, lineHeight: 23, color: 'rgba(255,255,255,0.82)', marginBottom: 4 },
  cuerpo: { flex: 1 },
  lista: {
    padding: 20,
    gap: 12,
    width: '100%',
    maxWidth: ANCHO_MAXIMO,
    alignSelf: 'center',
  },
  introduccion: { gap: 18, marginBottom: 2 },
  acciones: { flexDirection: 'row', gap: 10 },
  accion: { flex: 1 },
  seccion: {
    fontSize: 13,
    fontWeight: '700',
    color: colores.textoSuave,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  // Mensaje que se muestra cuando la lista no tiene ningún lugar.
  vacio: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: colores.superficie,
    borderRadius: radio.l,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colores.borde,
  },
  iconoVacio: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colores.principalSuave,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  tituloVacio: { fontSize: 18, fontWeight: '700', color: colores.texto },
  textoVacio: { fontSize: 15, color: colores.textoSuave, textAlign: 'center' },
});
