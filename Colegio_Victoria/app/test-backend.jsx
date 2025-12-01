import { useEffect, useState } from 'react';
import { Alert, Text, View } from 'react-native';
import API from './services/api';

export default function TestBackend() {
  const [status, setStatus] = useState('Probando...');

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      setStatus('Conectando al backend...');
      
      // Probar endpoint de temas
      const response = await API.get('/temas');
      
      setStatus(`✅ CONEXIÓN EXITOSA! Temas encontrados: ${response.data.length}`);
      Alert.alert('✅ Backend Conectado', `Se encontraron ${response.data.length} temas`);
      
    } catch (error) {
      setStatus(`❌ ERROR: ${error.message}`);
      Alert.alert('❌ Error de Conexión', 
        `No se pudo conectar al backend:\n${error.message}\n\nAsegúrate de:\n1. Backend corriendo\n2. IP correcta\n3. Sin problemas de CORS`);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18, textAlign: 'center' }}>{status}</Text>
    </View>
  );
}
