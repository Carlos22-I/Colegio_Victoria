import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import {
    Dimensions,
    Image,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get("window");

export default function QuizSummaryScreen() {
  const [summaryData, setSummaryData] = useState(null);
  const [userData, setUserData] = useState(null);
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();

   useEffect(() => {
    loadSummaryData();
    loadUserData();
  }, []);

  const loadSummaryData = async () => {
    // Usar datos de los parámetros o datos mock si no hay parámetros
    if (params.score) {
      const score = parseInt(params.score);
      const correct = parseInt(params.correct);
      const incorrect = parseInt(params.incorrect);
      const totalQuestions = parseInt(params.totalQuestions);
      
      const calculatedData = {
        score: score,
        correct: correct,
        incorrect: incorrect,
        totalQuestions: totalQuestions,
        percentage: Math.round((correct / totalQuestions) * 100),
        unlockRequirement: 80,
        timeSpent: "4:30", // Esto podría venir de los parámetros también
        topic: params.topic || "Quiz Completado"
      };
      setSummaryData(calculatedData);
    } else {
      // Datos mock por defecto (para desarrollo)
      const mockData = {
        score: 300,
        correct: 3,
        incorrect: 2,
        totalQuestions: 5,
        percentage: 60,
        unlockRequirement: 80,
        timeSpent: "4:30",
        topic: "Introducción a los Hidrocarburos",
      };
      setSummaryData(mockData);
    }
  };

  const loadUserData = async () => {
    try {
      const userDataString = await SecureStore.getItemAsync("userData");
      if (userDataString) {
        setUserData(JSON.parse(userDataString));
      }
    } catch (error) {
      console.error("Error loading user data:", error);
    }
  };

 const handleReattempt = () => {
  console.log("Reiniciar Quiz");
  // REEMPLAZAR con las preguntas del quiz
  router.replace('/quiz-question');
};

const handleReview = () => {
  console.log("Repasar Tema");
  // REEMPLAZAR con el temario
  router.replace('/temario');
};

const handleGoHome = () => {
  console.log("Volver al Inicio");
  // REEMPLAZAR con el home
  router.replace('/home');
};

  if (!summaryData) {
    return (
      <LinearGradient colors={["#05A42E", "#052450"]} style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Cargando resultados...</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  const isUnlockFailed = summaryData.percentage < summaryData.unlockRequirement;
  const isExcellent = summaryData.percentage >= 90;
  const isGood = summaryData.percentage >= 70;

  return (
    <LinearGradient colors={["#05A42E", "#052450"]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header con Logo */}
        <View style={styles.header}>
          <Image
            source={require("../assets/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Contenedor Principal de Resumen */}
        <View style={styles.summaryBox}>
          <Text style={styles.title}>Resumen del Quiz</Text>
          <Text style={styles.topicText}>{summaryData.topic}</Text>

          {/* Puntaje Grande */}
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreValue}>{summaryData.score}</Text>
            <Text style={styles.scoreLabel}>PUNTOS</Text>
          </View>

          {/* Emoji de resultado */}
          <Text style={styles.resultEmoji}>
            {isExcellent ? "🎉" : isGood ? "👍" : "💪"}
          </Text>

          {/* Mensaje de resultado */}
          <Text style={styles.resultMessage}>
            {isExcellent
              ? "¡Excelente trabajo!"
              : isGood
              ? "¡Buen trabajo!"
              : "¡Sigue practicando!"}
          </Text>

          {/* Estadísticas de Respuestas */}
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, styles.correctText]}>
                {summaryData.correct}
              </Text>
              <Text style={styles.statLabel}>Correctas</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, styles.incorrectText]}>
                {summaryData.incorrect}
              </Text>
              <Text style={styles.statLabel}>Incorrectas</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, styles.percentageText]}>
                {summaryData.percentage}%
              </Text>
              <Text style={styles.statLabel}>Porcentaje</Text>
            </View>
          </View>

          {/* Tiempo utilizado */}
          <View style={styles.timeContainer}>
            <Text style={styles.timeLabel}>Tiempo utilizado:</Text>
            <Text style={styles.timeValue}>{summaryData.timeSpent}</Text>
          </View>

          {/* Mensaje de Desbloqueo */}
          {isUnlockFailed && (
            <View style={styles.unlockContainer}>
              <Text style={styles.unlockMessage}>
                Necesitas al menos {summaryData.unlockRequirement}% para
                desbloquear el siguiente tema
              </Text>
            </View>
          )}

          {/* Botones de Acción */}
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.retryButton}
              onPress={handleReattempt}
            >
              <Text style={styles.retryButtonText}>Reintentar Quiz</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.reviewButton}
              onPress={handleReview}
            >
              <Text style={styles.reviewButtonText}>Repasar Tema</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
              <Text style={styles.homeButtonText}>Volver al Inicio</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    paddingTop: Platform.OS === "android" ? 35 : 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "white",
    fontSize: 18,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  logo: {
    width: 150,
    height: 60,
  },
  summaryBox: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFC928",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#052450",
    marginBottom: 5,
    textAlign: "center",
  },
  topicText: {
    fontSize: 16,
    color: "rgba(5, 66, 80, 0.7)",
    marginBottom: 20,
    textAlign: "center",
  },
  scoreContainer: {
    backgroundColor: "#FFC928",
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: "center",
    minWidth: 180,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#000",
  },
  scoreLabel: {
    fontSize: 16,
    color: "rgba(0, 0, 0, 0.7)",
    fontWeight: "600",
    marginTop: -5,
  },
  resultEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  resultMessage: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#052450",
    marginBottom: 25,
    textAlign: "center",
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 25,
  },
  statItem: {
    flex: 1,
    backgroundColor: "rgba(5, 66, 80, 0.05)",
    paddingVertical: 15,
    marginHorizontal: 5,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(5, 66, 80, 0.1)",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
  },
  correctText: {
    color: "#4CAF50",
  },
  incorrectText: {
    color: "#F44336",
  },
  percentageText: {
    color: "#052450",
  },
  statLabel: {
    fontSize: 14,
    color: "rgba(5, 66, 80, 0.7)",
    marginTop: 5,
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "rgba(5, 66, 80, 0.05)",
    borderRadius: 8,
  },
  timeLabel: {
    fontSize: 14,
    color: "rgba(5, 66, 80, 0.7)",
    marginRight: 10,
  },
  timeValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#052450",
  },
  unlockContainer: {
    backgroundColor: "rgba(244, 67, 54, 0.1)",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(244, 67, 54, 0.3)",
  },
  unlockMessage: {
    textAlign: "center",
    fontSize: 14,
    color: "#F44336",
    fontWeight: "600",
  },
  buttonsContainer: {
    width: '100%',
    marginTop: 10,
    paddingBottom: 35, // ⬅️ ESPACIO EXTRA para evitar botones del sistema
    },
  retryButton: {
    backgroundColor: "#FFC928",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  retryButtonText: {
    color: "#000",
    fontSize: 18,
    fontWeight: "bold",
  },
  reviewButton: {
    backgroundColor: "rgba(5, 66, 80, 0.9)",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  reviewButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  homeButton: {
    backgroundColor: "rgba(5, 66, 80, 0.1)",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(5, 66, 80, 0.3)",
  },
  homeButtonText: {
    color: "#052450",
    fontSize: 18,
    fontWeight: "bold",
  },
});
