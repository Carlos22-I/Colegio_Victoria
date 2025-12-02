import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import API from '../app/services/api';
import OfflineBanner from '../components/OfflineBanner';

export default function TemarioScreen() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTemas();
  }, []);

  const loadTemas = async () => {
    try {
      console.log('📖 Cargando temas desde backend...');
      const response = await API.get('/temas');
      
      // Asegurar que los datos tengan la estructura correcta
      const temasFromBackend = response.data.map(tema => ({
        idTema: tema.idTema,
        titulo: tema.titulo,
        descripcion: tema.descripcion || 'Descripción no disponible',
        icono: tema.icono || '📚',
        completado: tema.completado || false
      }));
      
      console.log('✅ Temas cargados:', temasFromBackend);
      setTopics(temasFromBackend);
    } catch (error) {
      console.error('❌ Error cargando temas:', error);
      Alert.alert("Error", "No se pudieron cargar los temas del servidor");
      // Mantener datos mock como fallback
      setTopics([
        { idTema: 1, titulo: 'Introducción a los Hidrocarburos', descripcion: 'Conceptos básicos y fundamentales', icono: '📚' },
        { idTema: 2, titulo: 'Alcanos', descripcion: 'Hidrocarburos de cadena abierta saturada', icono: '📚' },
        // ... otros temas de fallback
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleTopicPress = async (topic) => {
    try {
      // Aquí podrías cargar el contenido detallado del tema
      // const contenidoResponse = await API.get(`/contenido/tema/${topic.idTema}`);
      
      Alert.alert(
        `Tema: ${topic.titulo}`,
        `Próximamente: Contenido detallado del tema\n\n${topic.descripcion}`
      );
    } catch (error) {
      console.error('Error loading topic content:', error);
      Alert.alert("Info", `Tema: ${topic.titulo}\n\n${topic.descripcion}`);
    }
  };

  const handleBack = () => {
    router.back();
  };

  if (loading) {
    return (
      <LinearGradient colors={["#05A42E", "#052450"]} style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <OfflineBanner /> {/* ← Agrega esta línea */}
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Cargando temas...</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={["#05A42E", "#052450"]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header con Botón Atrás y Logo */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>← Volver</Text>
          </TouchableOpacity>
          
          <Image
            source={require("../assets/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Título Principal */}
        <Text style={styles.title}>Temario</Text>
        
        {/* Lista de Temas */}
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
        >
          {topics.map((topic) => (
            <TouchableOpacity
              key={topic.idTema}
              style={styles.topicButton}
              onPress={() => handleTopicPress(topic)}
              activeOpacity={0.7}
            >
              <View style={styles.topicContent}>
                {/* Número del Tema */}
                <View style={[styles.topicNumberContainer, { backgroundColor: '#FFC928' }]}>
                  <Text style={styles.topicNumber}>{topic.idTema}</Text>
                </View>

                {/* Información del Tema */}
                <View style={styles.textContainer}>
                  <Text style={styles.topicTitle}>{topic.titulo}</Text>
                  <Text style={styles.topicSubtitle}>
                    {topic.descripcion}
                  </Text>
                </View>

                {/* Indicador de Disponible */}
                <Text style={styles.availableIcon}>✅</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// Los estilos se mantienen igual...
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 35 : 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: 'white',
    fontSize: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
  logo: {
    width: 120,
    height: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginVertical: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  topicButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    padding: 20,
    marginVertical: 8,
    borderWidth: 2,
    borderColor: '#FFC928',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  topicContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topicNumberContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  topicNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  textContainer: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  topicSubtitle: {
    fontSize: 14,
    color: 'rgba(0, 0, 0, 0.7)',
  },
  availableIcon: {
    fontSize: 20,
    marginLeft: 10,
  },
});