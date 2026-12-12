import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useLugares } from '../context/lugares';
import { colores, radio, sombra } from '../constants/colores';
import { NOMBRES_CATEGORIAS, datosCategoria } from '../constants/categorias';
import Boton from '../components/Boton';

const MAX_NOMBRE = 60;

export default function Formulario() {
  const { añadirLugar } = useLugares();
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoria, setCategoria] = useState(NOMBRES_CATEGORIAS[0]);
  // null y no '': con '' el && dejaría un texto vacío fuera de <Text> y en el móvil falla.
  const [error, setError] = useState(null);
  const [campoActivo, setCampoActivo] = useState(null); // para resaltar el campo con el foco

  function cambiarNombre(texto) {
    setNombre(texto);
    if (error) setError(null); // el aviso se quita en cuanto se empieza a escribir
  }

  function guardar() {
    const limpio = nombre.trim();
    if (limpio.length === 0) {
      // El aviso se ve debajo del campo (en la web Alert no muestra nada).
      setError('Escribe el nombre del lugar.');
      Alert.alert('Nombre vacío', 'Introduce el nombre');
      return;
    }
    añadirLugar({ nombre: limpio, descripcion: descripcion.trim(), categoria });
    Alert.alert('Hecho', 'Lugar añadido');
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <KeyboardAvoidingView style={styles.pantalla} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.contenedor} keyboardShouldPersistTaps="handled">
        <View style={styles.tarjeta}>
          <View style={styles.cabeceraCampo}>
            <Text style={styles.etiqueta}>Nombre</Text>
            <Text style={styles.contador}>{nombre.length}/{MAX_NOMBRE}</Text>
          </View>
          <TextInput
            value={nombre}
            onChangeText={cambiarNombre}
            maxLength={MAX_NOMBRE}
            placeholder="Por ejemplo: Castell de Bellver"
            placeholderTextColor={colores.textoTenue}
            onFocus={() => setCampoActivo('nombre')}
            onBlur={() => setCampoActivo(null)}
            style={[styles.campo, campoActivo === 'nombre' && styles.campoActivo, error && styles.campoError]}
          />
          {error && (
            <View style={styles.error}>
              <Ionicons name="alert-circle" size={16} color={colores.peligro} />
              <Text style={styles.textoError}>{error}</Text>
            </View>
          )}

          <Text style={[styles.etiqueta, styles.separado]}>Descripción</Text>
          <TextInput
            multiline
            value={descripcion}
            onChangeText={setDescripcion}
            placeholder="¿Qué tiene de especial?"
            placeholderTextColor={colores.textoTenue}
            onFocus={() => setCampoActivo('descripcion')}
            onBlur={() => setCampoActivo(null)}
            style={[styles.campo, styles.campoLargo, campoActivo === 'descripcion' && styles.campoActivo]}
          />
        </View>

        <View style={styles.tarjeta}>
          <Text style={styles.etiqueta}>Categoría</Text>
          {/* Un botón por categoría, con su icono y su color; el elegido se rellena. */}
          <View style={styles.opciones}>
            {NOMBRES_CATEGORIAS.map((opcion) => {
              const elegida = opcion === categoria;
              const datos = datosCategoria(opcion);
              return (
                <Pressable
                  key={opcion}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: elegida }}
                  onPress={() => setCategoria(opcion)}
                  style={({ pressed }) => [
                    styles.opcion,
                    elegida && { backgroundColor: datos.fondo, borderColor: datos.color },
                    pressed && styles.pulsado,
                  ]}
                >
                  <Ionicons name={datos.icono} size={16} color={elegida ? datos.color : colores.textoSuave} />
                  <Text style={[styles.textoOpcion, elegida && { color: datos.color, fontWeight: '700' }]}>
                    {opcion}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Boton titulo="Guardar lugar" icono="checkmark" onPress={guardar} etiqueta="Guardar" />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  // Separa el formulario de los bordes y limita el ancho en pantallas grandes.
  contenedor: {
    padding: 20,
    gap: 16,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  tarjeta: {
    backgroundColor: colores.superficie,
    borderRadius: radio.l,
    padding: 18,
    gap: 8,
    ...sombra,
  },
  cabeceraCampo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  etiqueta: { fontSize: 14, fontWeight: '700', color: colores.texto },
  separado: { marginTop: 10 },
  contador: { fontSize: 12, color: colores.textoTenue },
  campo: {
    backgroundColor: colores.superficieSuave,
    borderWidth: 1.5,
    borderColor: 'transparent',
    borderRadius: radio.m,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 50,
    fontSize: 16,
    color: colores.texto,
  },
  campoActivo: { borderColor: colores.principal, backgroundColor: colores.superficie },
  campoError: { borderColor: colores.peligro, backgroundColor: colores.peligroSuave },
  // Solo para la descripción: más alto y con el texto empezando arriba (Android).
  campoLargo: { minHeight: 120, textAlignVertical: 'top' },
  error: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  textoError: { color: colores.peligro, fontSize: 14, fontWeight: '600' },
  opciones: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colores.superficie,
    borderWidth: 1.5,
    borderColor: colores.borde,
    borderRadius: radio.pildora,
    paddingHorizontal: 14,
    minHeight: 42,
  },
  textoOpcion: { fontSize: 15, color: colores.textoSuave },
  pulsado: { opacity: 0.7 },
});
