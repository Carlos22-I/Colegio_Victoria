import { useEffect } from 'react';
import { Alert, Text, View } from 'react-native';
import API from './services/api';

export default function TestConexion() {
  useEffect(() => {
    testConexion();
  }, []);

  const testConexion = async () => {
    try {
      const response = await API.get('/temas');
      Alert.alert('✅ Conexión Exitosa', `Se conectó al backend. Temas: ${response.data.length}`);
    } catch (error) {
      Alert.alert('❌ Error de Conexión', `No se pudo conectar al backend: ${error.message}`);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Probando conexión al backend...</Text>
    </View>
  );
}