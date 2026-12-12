import { StyleSheet, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { datosCategoria } from '../constants/categorias';

// Cuadrado redondeado con el icono y el color de la categoría.
export default function IconoCategoria({ categoria, tamano = 48 }) {
  const datos = datosCategoria(categoria);
  return (
    <View
      style={[
        styles.caja,
        { width: tamano, height: tamano, borderRadius: tamano * 0.3, backgroundColor: datos.fondo },
      ]}
    >
      <Ionicons name={datos.icono} size={tamano * 0.5} color={datos.color} />
    </View>
  );
}

const styles = StyleSheet.create({
  caja: { justifyContent: 'center', alignItems: 'center' },
});
