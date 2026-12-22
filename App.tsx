import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>MI PERFIL</Text>
        <Text style={styles.dato}>Nombre: Ana Pérez</Text>
        <Text style={styles.dato}>Curso: Segundo BGU</Text>
        <Text style={styles.dato}>Especialidad: Desarrollo de Software</Text>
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
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    gap: 10,
  },
  titulo: {
    color: '#1D4ED8',        // Color de letra
    fontSize: 24,            // Tamaño de letra
    fontFamily: 'serif',     // Tipo de letra
    fontWeight: 'bold',      // Grosor
    marginBottom: 6,
  },
  dato: {
    color: '#111827',        // Color de letra
    fontSize: 17,            // Tamaño de letra
    fontFamily: 'sans-serif',// Tipo de letra
  },
});