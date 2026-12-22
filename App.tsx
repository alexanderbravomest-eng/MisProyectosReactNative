import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';

export default function App() {
  const mostrarSaludo = () => {
    Alert.alert('¡Hola!', 'Bienvenido a mi aplicación');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mensaje}>Presiona el botón para recibir un saludo</Text>

      <Pressable style={styles.boton} onPress={mostrarSaludo}>
        <Text style={styles.textoBoton}>SALUDAR</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
  mensaje: {
    color: '#1F2937',         // Color de letra
    fontSize: 20,             // Tamaño de letra
    fontFamily: 'sans-serif', // Tipo de letra
    textAlign: 'center',
  },
  boton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  textoBoton: {
    color: '#FFFFFF',         // Color de letra del botón
    fontSize: 16,             // Tamaño de letra del botón
    fontFamily: 'monospace',  // Tipo de letra del botón
    fontWeight: 'bold',
  },
});