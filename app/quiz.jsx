import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const quizzes = [
  { id: 1, title: 'Introducción a los Hidrocarburos', progress: 100, isCompleted: true, numberColor: '#FFC928' },
  { id: 2, title: 'Alcanos', progress: 40, isCompleted: false, numberColor: '#FFC928' },
  { id: 3, title: 'Alquenos', progress: 0, isCompleted: false, numberColor: '#FFC928' },
  { id: 4, title: 'Alquinos', progress: 0, isCompleted: false, numberColor: '#FFC928' },
  { id: 5, title: 'Alcoholes', progress: 0, isCompleted: false, numberColor: '#FFC928' },
  { id: 6, title: 'Éteres', progress: 0, isCompleted: false, numberColor: '#FFC928' },
  { id: 7, title: 'Aldehídos', progress: 0, isCompleted: false, numberColor: '#FFC928' },
  { id: 8, title: 'Cetonas', progress: 0, isCompleted: false, numberColor: '#FFC928' },
];

export default function QuizScreen() {
  const handlePlayPress = (quiz) => {
    console.log(`Iniciando Quiz: ${quiz.title}`);
    alert(`Iniciando quiz: ${quiz.title}\n\n(Para desarrollo - funcionalidad en progreso)`);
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
        <Text style={styles.title}>Quizzes</Text>
        
        {/* Lista de Quizzes */}
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContent}
          showsVerticalScrollIndicator={false}
        >
          {quizzes.map((quiz) => (
            <View key={quiz.id} style={styles.quizItem}>
              <View style={styles.quizContent}>
                
                {/* Número del Quiz */}
                <View style={[styles.quizNumberContainer, { backgroundColor: quiz.numberColor }]}>
                  <Text style={styles.quizNumber}>{quiz.id}</Text>
                </View>

                {/* Información del Quiz */}
                <View style={styles.textContainer}>
                  <Text style={styles.quizTitle}>{quiz.title}</Text>
                  <Text style={styles.quizProgress}>{quiz.progress}% completado</Text>
                  
                  {/* Barra de Progreso */}
                  <View style={styles.progressBarContainer}>
                    <View style={[styles.progressBar, { width: `${quiz.progress}%` }]} />
                  </View>
                </View>
              </View>

              {/* Botón Play */}
              <TouchableOpacity
                style={styles.playButton}
                onPress={() => handlePlayPress(quiz)}
              >
                <Ionicons name="play-circle" size={40} color="#FFC928" />
              </TouchableOpacity>
            </View>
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
  quizItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  quizContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  quizNumberContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  quizNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  textContainer: {
    flex: 1,
  },
  quizTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  quizProgress: {
    fontSize: 12,
    color: 'rgba(0, 0, 0, 0.7)',
    marginBottom: 6,
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 3,
    width: '100%',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#FFC928',
    borderRadius: 3,
  },
  playButton: {
    padding: 5,
    marginLeft: 10,
  },
});