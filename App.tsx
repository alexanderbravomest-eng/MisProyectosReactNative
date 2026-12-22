import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mi agenda</Text>
      <Text style={styles.nombre}>Nicolás Bravo</Text>

      <View style={styles.menu}>
        <Pressable
          style={styles.boton}
          onPress={() =>
            Alert.alert('Clases', 'Hoy toca mate a las 8 y redes a las 10.')
          }
        >
          <Text style={styles.textoBoton}>Clases</Text>
        </Pressable>

        <Pressable
          style={styles.boton}
          onPress={() =>
            Alert.alert('Actividades', 'Avanzar el informe y revisar apuntes.')
          }
        >
          <Text style={styles.textoBoton}>Actividades</Text>
        </Pressable>

        <Pressable
          style={styles.boton}
          onPress={() =>
            Alert.alert(
              'Recordatorios',
              'Llevar el cargador y no olvidar el almuerzo.'
            )
          }
        >
          <Text style={styles.textoBoton}>Recordatorios</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    padding: 20,
  },
  titulo: {
    color: '#0F172A',         // Color de letra del título
    fontSize: 28,             // Tamaño de letra del título
    fontFamily: 'serif',      // Tipo de letra del título
    fontWeight: 'bold',
    textAlign: 'center',
  },
  nombre: {
    color: '#475569',         // Color de letra del nombre
    fontSize: 18,             // Tamaño de letra del nombre
    fontFamily: 'sans-serif', // Tipo de letra del nombre
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 22,
  },
  menu: {
    width: '100%',
    maxWidth: 320,
    gap: 12,
  },
  boton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#FFFFFF',         // Color de letra de los botones
    fontSize: 16,             // Tamaño de letra de los botones
    fontFamily: 'sans-serif', // Tipo de letra de los botones
    fontWeight: '600',
  },
});