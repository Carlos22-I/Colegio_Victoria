import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
    Image // ✅ IMPORTANTE: Añadir Image aquí
    ,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const topics = [
  { id: 1, title: 'Introducción a los Hidrocarburos', subtitle: 'Conceptos básicos y fundamentales', isLocked: false, numberColor: '#FFC928' },
  { id: 2, title: 'Alcanos', subtitle: 'Hidrocarburos de cadena abierta saturada', isLocked: false, numberColor: '#FFC928' },
  { id: 3, title: 'Alquenos', subtitle: 'Hidrocarburos con dobles enlaces', isLocked: false, numberColor: '#FFC928' },
  { id: 4, title: 'Alquinos', subtitle: 'Hidrocarburos con triples enlaces', isLocked: false, numberColor: '#FFC928' },
  { id: 5, title: 'Alcoholes', subtitle: 'Clasificación y nomenclatura', isLocked: false, numberColor: '#FFC928' },
  { id: 6, title: 'Éteres', subtitle: 'Compuestos con grupo funcional -O-', isLocked: false, numberColor: '#FFC928' },
  { id: 7, title: 'Aldehídos', subtitle: 'Grupo funcional carbonilo', isLocked: false, numberColor: '#FFC928' },
  { id: 8, title: 'Cetonas', subtitle: 'Compuestos carbonílicos', isLocked: false, numberColor: '#FFC928' },
];

export default function TemarioScreen() {
  const handleTopicPress = (topic) => {
    console.log(`Abriendo tema: ${topic.title}`);
    alert(`Abriendo: ${topic.title}\n\n(Para desarrollo - todos los temas están disponibles)`);
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <LinearGradient
      colors={["#05A42E", "#052450"]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header con Botón Atrás */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>← Volver</Text>
          </TouchableOpacity>
          
          {/* Logo con imagen */}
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
              key={topic.id}
              style={styles.topicButton}
              onPress={() => handleTopicPress(topic)}
              activeOpacity={0.7}
            >
              <View style={styles.topicContent}>
                {/* Número del Tema */}
                <View style={[styles.topicNumberContainer, { backgroundColor: topic.numberColor }]}>
                  <Text style={styles.topicNumber}>{topic.id}</Text>
                </View>

                {/* Información del Tema */}
                <View style={styles.textContainer}>
                  <Text style={styles.topicTitle}>{topic.title}</Text>
                  <Text style={styles.topicSubtitle}>
                    {topic.subtitle}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 35 : 0,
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