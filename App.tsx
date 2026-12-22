import { View, Text, Pressable, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>EDUAPP</Text>
      <Text style={styles.subtitulo}>Menú principal</Text>

      <View style={styles.menu}>
        <Pressable
          style={styles.boton}
          onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')}
        >
          <Text style={styles.textoBoton}>Mis cursos</Text>
        </Pressable>

        <Pressable
          style={styles.boton}
          onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')}
        >
          <Text style={styles.textoBoton}>Tareas</Text>
        </Pressable>

        <Pressable
          style={styles.boton}
          onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')}
        >
          <Text style={styles.textoBoton}>Perfil</Text>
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
    backgroundColor: '#F9FAFB',
    padding: 20,
  },
  titulo: {
    color: '#1E40AF',         // Color de letra del título
    fontSize: 30,             // Tamaño de letra del título
    fontFamily: 'serif',      // Tipo de letra del título
    fontWeight: 'bold',
  },
  subtitulo: {
    color: '#4B5563',         // Color de letra del subtítulo
    fontSize: 18,             // Tamaño de letra del subtítulo
    fontFamily: 'sans-serif', // Tipo de letra del subtítulo
    marginBottom: 20,
  },
  menu: {
    width: '100%',
    maxWidth: 300,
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