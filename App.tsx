import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Técnico Salesiano</Text>
      <Text style={styles.bienvenida}>Bienvenidos, qué bueno tenerlos por acá</Text>

      <View style={styles.menu}>
        <Pressable
          style={styles.boton}
          onPress={() =>
            Alert.alert('Oferta académica', 'Bachillerato en ciencias y técnico.')
          }
        >
          <Text style={styles.textoBoton}>Oferta académica</Text>
        </Pressable>

        <Pressable
          style={styles.boton}
          onPress={() =>
            Alert.alert('Horarios', 'Entramos a las 7:00 y salimos a la 1:30.')
          }
        >
          <Text style={styles.textoBoton}>Horarios</Text>
        </Pressable>

        <Pressable
          style={styles.boton}
          onPress={() =>
            Alert.alert('Contacto', 'Escríbenos a secretaria@institucion.edu')
          }
        >
          <Text style={styles.textoBoton}>Contacto</Text>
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
  bienvenida: {
    color: '#334155',         // Color de letra del mensaje
    fontSize: 17,             // Tamaño de letra del mensaje
    fontFamily: 'sans-serif', // Tipo de letra del mensaje
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 22,
  },
  menu: {
    width: '100%',
    maxWidth: 320,
    gap: 12,
  },
  boton: {
    backgroundColor: '#1D4ED8',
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