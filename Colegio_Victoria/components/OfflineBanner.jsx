import { StyleSheet, Text, View } from 'react-native';
import { isBackendAvailable } from '../app/services/api';

export default function OfflineBanner() {
  if (isBackendAvailable()) {
    return null; // No mostrar si el backend está disponible
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>🔌 Modo Offline - Usando datos de demostración</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFC928',
    paddingVertical: 8,
    paddingHorizontal: 15,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#FFA500',
  },
  text: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
  },
});