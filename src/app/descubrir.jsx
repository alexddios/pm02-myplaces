import { ActivityIndicator, FlatList, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import { useNetInfo } from '@react-native-community/netinfo';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colores, radio, sombra } from '../constants/colores';
import EstadoConexion from '../components/EstadoConexion';
import Boton from '../components/Boton';

// Centro de Palma. La API devuelve los artículos de Wikipedia que están cerca de este punto.
const LATITUD = 39.5694;
const LONGITUD = 2.6502;
const RADIO_METROS = 10000; // 10 km es el máximo que permite la API

// Monta la URL de la API con las coordenadas que se le pasan.
function crearUrl(latitud, longitud) {
  return 'https://es.wikipedia.org/w/api.php?action=query&list=geosearch&format=json&origin=*' +
    `&gscoord=${latitud}%7C${longitud}&gsradius=${RADIO_METROS}&gslimit=30`;
}

// Muestra la distancia en metros o en kilómetros según lo lejos que esté.
function formatearDistancia(metros) {
  if (metros < 1000) return `${Math.round(metros)} m`;
  return `${(metros / 1000).toFixed(1)} km`;
}

// Abre el artículo de Wikipedia del lugar (pageid es su número de página).
function abrirArticulo(pageid) {
  Linking.openURL(`https://es.wikipedia.org/?curid=${pageid}`);
}

export default function Descubrir() {
  const red = useNetInfo();

  // Al arrancar isConnected vale null (aún no se sabe): solo es "sin red" si es false.
  const sinConexion = red.isConnected === false;

  const [coordenadas, setCoordenadas] = useState({ latitud: LATITUD, longitud: LONGITUD });
  const [resultados, setResultados] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  // Cada vez que cambia, el useEffect vuelve a hacer la consulta.
  const [intento, setIntento] = useState(0);
  // null y no '': con '' el && dejaría un texto vacío fuera de <Text> y en el móvil falla.
  const [avisoUbicacion, setAvisoUbicacion] = useState(null);
  const [buscandoUbicacion, setBuscandoUbicacion] = useState(false);

  useEffect(() => {
    if (sinConexion) return;
    async function obtenerDatos() {
      try {
        // Wikipedia rechaza las peticiones que no dicen qué aplicación las hace.
        const respuesta = await fetch(crearUrl(coordenadas.latitud, coordenadas.longitud), {
          headers: { 'User-Agent': 'MyPlaces/1.0 (practica DAM)' },
        });
        if (!respuesta.ok) throw new Error(`Respuesta HTTP ${respuesta.status}`);
        const datos = await respuesta.json();
        // Si no hay resultados, query o geosearch pueden no existir.
        setResultados(datos.query?.geosearch || []);
        // Si antes falló (por ejemplo, al perder la red), se quita el error.
        setError(null);
      } catch (e) {
        // console.warn y no console.error: en Expo Go el error tapa la pantalla.
        console.warn('Fallo al consultar la API:', e);
        setError('No se han podido cargar los lugares. Revisa la conexión.');
      } finally {
        setCargando(false);
      }
    }
    obtenerDatos();
  }, [intento, coordenadas, sinConexion]);

  // Vuelve al estado de carga y cambia "intento" para que se repita la consulta.
  function reintentar() {
    setCargando(true);
    setError(null);
    setIntento((n) => n + 1);
  }

  // Pide permiso de ubicación y, si se concede, busca lugares cerca del usuario.
  async function usarMiUbicacion() {
    setAvisoUbicacion(null);
    setBuscandoUbicacion(true);
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setAvisoUbicacion('No has dado permiso de ubicación. Se muestran lugares de Palma.');
      setBuscandoUbicacion(false);
      return;
    }
    try {
      const pos = await Location.getCurrentPositionAsync({});
      setCargando(true);
      setCoordenadas({ latitud: pos.coords.latitude, longitud: pos.coords.longitude });
    } catch (e) {
      // Por ejemplo, si el GPS del móvil está desactivado.
      console.warn('Error de ubicación:', e);
      setAvisoUbicacion('No se ha podido obtener la ubicación.');
    } finally {
      setBuscandoUbicacion(false);
    }
  }

  function volver() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }

  // Va antes que "cargando": sin red no se hace el fetch y cargando se quedaría siempre en true.
  if (sinConexion) {
    return (
      <Estado
        icono="cloud-offline-outline"
        color={colores.peligro}
        titulo="No hay conexión a internet"
        texto="Los lugares se cargarán solos cuando vuelva la red."
      >
        <EstadoConexion />
      </Estado>
    );
  }

  if (cargando) {
    return (
      <View style={styles.centrado}>
        <ActivityIndicator size="large" color={colores.principal} />
        <Text style={styles.textoEstado}>Buscando lugares…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <Estado icono="warning-outline" color={colores.peligro} titulo="Algo ha fallado" texto={error}>
        <Boton titulo="Reintentar" icono="refresh" onPress={reintentar} estilo={styles.botonEstado} />
      </Estado>
    );
  }

  const cercaDePalma = coordenadas.latitud === LATITUD;

  return (
    <View style={styles.pantalla}>
      <FlatList
        data={resultados}
        keyExtractor={(item) => item.pageid.toString()}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <View style={styles.cabecera}>
            <EstadoConexion />
            {/* Tarjeta con el punto desde el que se busca */}
            <View style={styles.tarjetaUbicacion}>
              <View style={styles.iconoUbicacion}>
                <Ionicons name={cercaDePalma ? 'business' : 'navigate'} size={22} color={colores.sobrePrincipal} />
              </View>
              <View style={styles.textosUbicacion}>
                <Text style={styles.tituloUbicacion}>
                  {cercaDePalma ? 'Lugares de interés cerca de Palma' : 'Lugares de interés cerca de ti'}
                </Text>
                <Text style={styles.coordenadas}>
                  {coordenadas.latitud.toFixed(5) + ' , ' + coordenadas.longitud.toFixed(5)}
                </Text>
              </View>
            </View>

            {avisoUbicacion && (
              <View style={styles.aviso}>
                <Ionicons name="information-circle" size={18} color={colores.peligro} />
                <Text style={styles.textoAviso}>{avisoUbicacion}</Text>
              </View>
            )}

            <Boton
              titulo={buscandoUbicacion ? 'Buscando tu ubicación…' : 'Usar mi ubicación'}
              icono="locate"
              tipo="suave"
              deshabilitado={buscandoUbicacion}
              onPress={usarMiUbicacion}
            />
            <Text style={styles.seccion}>{resultados.length} resultados · toca uno para abrirlo</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.vacio}>
            <Ionicons name="search-outline" size={30} color={colores.textoTenue} />
            <Text style={styles.tituloVacio}>No se han encontrado lugares</Text>
            <Text style={styles.textoEstado}>Prueba de nuevo más tarde.</Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <Pressable
            accessibilityRole="link"
            accessibilityLabel={`${item.title}, a ${formatearDistancia(item.dist)}`}
            onPress={() => abrirArticulo(item.pageid)}
            style={({ pressed }) => [styles.tarjeta, pressed && styles.pulsado]}
          >
            <Text style={styles.numero}>{index + 1}</Text>
            <Text style={styles.tituloTarjeta} numberOfLines={2}>{item.title}</Text>
            <View style={styles.distancia}>
              <Ionicons name="walk" size={13} color={colores.principal} />
              <Text style={styles.textoDistancia}>{formatearDistancia(item.dist)}</Text>
            </View>
          </Pressable>
        )}
      />
      <View style={styles.pie}>
        <Boton titulo="Volver" icono="arrow-back" tipo="secundario" onPress={volver} />
      </View>
    </View>
  );
}

// Pantalla centrada para los estados sin conexión y de error.
function Estado({ icono, color, titulo, texto, children }) {
  return (
    <View style={styles.centrado}>
      <View style={[styles.iconoEstado, { backgroundColor: colores.peligroSuave }]}>
        <Ionicons name={icono} size={34} color={color} />
      </View>
      <Text style={styles.tituloEstado}>{titulo}</Text>
      <Text style={styles.textoEstado}>{texto}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: colores.fondo },
  lista: { padding: 20, gap: 10, width: '100%', maxWidth: 640, alignSelf: 'center' },
  cabecera: { gap: 12, marginBottom: 6 },
  tarjetaUbicacion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colores.superficie,
    borderRadius: radio.l,
    padding: 16,
    ...sombra,
  },
  iconoUbicacion: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: colores.principal,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textosUbicacion: { flex: 1, gap: 2 },
  tituloUbicacion: { fontSize: 16, fontWeight: '700', color: colores.texto },
  coordenadas: { fontSize: 13, color: colores.textoSuave, fontVariant: ['tabular-nums'] },
  aviso: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colores.peligroSuave,
    borderRadius: radio.m,
    padding: 12,
  },
  textoAviso: { flex: 1, color: colores.peligro, fontSize: 14, fontWeight: '600' },
  seccion: {
    fontSize: 13,
    fontWeight: '700',
    color: colores.textoSuave,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginTop: 6,
  },
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
    gap: 12,
    backgroundColor: colores.fondo,
  },
  iconoEstado: { width: 72, height: 72, borderRadius: 36, justifyContent: 'center', alignItems: 'center' },
  tituloEstado: { fontSize: 20, fontWeight: '800', color: colores.texto, textAlign: 'center' },
  textoEstado: { fontSize: 15, color: colores.textoSuave, textAlign: 'center', lineHeight: 21 },
  botonEstado: { alignSelf: 'stretch', marginTop: 8 },
  vacio: {
    alignItems: 'center',
    gap: 6,
    paddingVertical: 40,
    backgroundColor: colores.superficie,
    borderRadius: radio.l,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colores.borde,
  },
  tituloVacio: { fontSize: 18, fontWeight: '700', color: colores.texto },
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: colores.superficie,
    borderRadius: radio.m,
    borderWidth: 1,
    borderColor: colores.borde,
  },
  numero: { width: 24, fontSize: 13, fontWeight: '700', color: colores.textoTenue, textAlign: 'center' },
  tituloTarjeta: { flex: 1, fontSize: 16, fontWeight: '600', color: colores.texto },
  distancia: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colores.principalSuave,
    borderRadius: radio.pildora,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  textoDistancia: { fontSize: 13, fontWeight: '700', color: colores.principal },
  pulsado: { opacity: 0.7 },
  pie: {
    padding: 16,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: colores.borde,
    backgroundColor: colores.superficie,
  },
});
