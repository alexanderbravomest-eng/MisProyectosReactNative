import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenidos a mi app</Text>
      <Text style={styles.subtitulo}>Estoy aprendiendo React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  titulo: {
    color: '#2563EB',        
    fontSize: 28,            
    fontFamily: 'serif',     
    fontWeight: 'bold',      
  },
  subtitulo: {
    color: '#374151',
    fontSize: 18,
    fontFamily: 'sans-serif',
    marginTop: 8,
  },
});