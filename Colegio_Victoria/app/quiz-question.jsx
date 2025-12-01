import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Alert,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

// Datos mock del quiz - temporal hasta conectar con backend
const mockQuiz = {
  idQuiz: 1,
  titulo: 'Introducción a los Hidrocarburos',
  preguntas: [
    {
      idPregunta: 1,
      enunciado: 'Los hidrocarburos son compuestos formados únicamente por:',
      tipo: 'opcion_multiple',
      puntaje: 20,
      opciones: [
        { idOpcion: 'a', texto: 'Carbono e hidrógeno', esCorrecta: true },
        { idOpcion: 'b', texto: 'Carbono, hidrógeno y oxígeno', esCorrecta: false },
        { idOpcion: 'c', texto: 'Carbono y nitrógeno', esCorrecta: false },
        { idOpcion: 'd', texto: 'Hidrógeno y oxígeno', esCorrecta: false }
      ]
    },
    {
      idPregunta: 2,
      enunciado: '¿Cuál de estos es un hidrocarburo saturado?',
      tipo: 'opcion_multiple',
      puntaje: 20,
      opciones: [
        { idOpcion: 'a', texto: 'Etino', esCorrecta: false },
        { idOpcion: 'b', texto: 'Eteno', esCorrecta: false },
        { idOpcion: 'c', texto: 'Etano', esCorrecta: true },
        { idOpcion: 'd', texto: 'Benceno', esCorrecta: false }
      ]
    },
    {
      idPregunta: 3,
      enunciado: 'La fórmula general de los alcanos es:',
      tipo: 'opcion_multiple',
      puntaje: 20,
      opciones: [
        { idOpcion: 'a', texto: 'CnH2n', esCorrecta: false },
        { idOpcion: 'b', texto: 'CnH2n+2', esCorrecta: true },
        { idOpcion: 'c', texto: 'CnH2n-2', esCorrecta: false },
        { idOpcion: 'd', texto: 'CnHn', esCorrecta: false }
      ]
    }
  ]
};

export default function QuizQuestionScreen() {
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuestas, setRespuestas] = useState({});
  const [tiempoRestante, setTiempoRestante] = useState(600); // 10 minutos en segundos
  const [quizCompletado, setQuizCompletado] = useState(false);

  // Timer del quiz
  useEffect(() => {
    if (tiempoRestante > 0 && !quizCompletado) {
      const timer = setTimeout(() => {
        setTiempoRestante(tiempoRestante - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (tiempoRestante === 0 && !quizCompletado) {
      finalizarQuiz();
    }
  }, [tiempoRestante, quizCompletado]);

  const pregunta = mockQuiz.preguntas[preguntaActual];
  const respuestaSeleccionada = respuestas[pregunta?.idPregunta];

  const handleOptionSelect = (opcionId) => {
    const preguntaId = pregunta.idPregunta;
    setRespuestas({
      ...respuestas,
      [preguntaId]: opcionId
    });
  };

  const handleCancel = () => {
    Alert.alert(
        'Cancelar Quiz',
        '¿Estás seguro de que quieres salir? Se perderá tu progreso.',
        [
        { text: 'Continuar', style: 'cancel' },
        { 
            text: 'Salir', 
            onPress: () => router.replace('/quiz') // ⬅️ REEMPLAZAR
        }
        ]
    );
    };

  const handleSubmit = () => {
    if (!respuestaSeleccionada) {
      Alert.alert('Selecciona una respuesta', 'Por favor, elige una opción antes de continuar.');
      return;
    }

    if (preguntaActual < mockQuiz.preguntas.length - 1) {
      setPreguntaActual(preguntaActual + 1);
    } else {
      finalizarQuiz();
    }
  };

  const finalizarQuiz = () => {
    // Calcular puntaje
    let correctas = 0;
    mockQuiz.preguntas.forEach(pregunta => {
        const respuesta = respuestas[pregunta.idPregunta];
        if (respuesta && pregunta.opciones.find(op => op.idOpcion === respuesta)?.esCorrecta) {
        correctas++;
        }
    });

    const puntajeTotal = correctas * 20;
    
    // REEMPLAZAR la pantalla actual con el resumen
    router.replace({
        pathname: '/quiz-summary',
        params: {
        score: puntajeTotal,
        correct: correctas,
        incorrect: mockQuiz.preguntas.length - correctas,
        totalQuestions: mockQuiz.preguntas.length,
        topic: mockQuiz.titulo
        }
    });
    };

  const formatoTiempo = (segundos) => {
    const mins = Math.floor(segundos / 60);
    const secs = segundos % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progress = ((preguntaActual + 1) / mockQuiz.preguntas.length) * 100;

  if (quizCompletado) {
    return (
      <LinearGradient colors={["#05A42E", "#052450"]} style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.completedContainer}>
            <Text style={styles.completedTitle}>¡Quiz Completado!</Text>
            <Text style={styles.completedSubtitle}>Gracias por completar el quiz</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={["#05A42E", "#052450"]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        
        {/* --- Encabezado de Progreso --- */}
        <View style={styles.progressHeader}>
          <View style={styles.progressInfo}>
            <Text style={styles.questionCountText}>
              Pregunta {preguntaActual + 1} de {mockQuiz.preguntas.length}
            </Text>
            <Text style={styles.timerText}>Tiempo: {formatoTiempo(tiempoRestante)}</Text>
          </View>
          <Text style={styles.topicText}>{mockQuiz.titulo}</Text>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
        </View>

        {/* --- Contenedor Principal de la Pregunta --- */}
        <View style={styles.questionContainer}>
          {/* Texto de la Pregunta */}
          <Text style={styles.questionText}>
            {pregunta.enunciado}
          </Text>

          {/* Puntaje de la pregunta */}
          <Text style={styles.puntajeText}>{pregunta.puntaje} puntos</Text>

          {/* Opciones de Respuesta */}
          <View style={styles.optionsContainer}>
            {pregunta.opciones.map((option) => (
              <TouchableOpacity
                key={option.idOpcion}
                style={[
                  styles.optionButton,
                  respuestaSeleccionada === option.idOpcion && styles.optionSelected,
                ]}
                onPress={() => handleOptionSelect(option.idOpcion)}
              >
                <View style={styles.radioButton}>
                  {respuestaSeleccionada === option.idOpcion && <View style={styles.radioFill} />}
                </View>
                <Text style={styles.optionText}>{option.texto}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* --- Botones de Acción --- */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.submitButton, !respuestaSeleccionada && styles.submitButtonDisabled]} 
            onPress={handleSubmit}
            disabled={!respuestaSeleccionada}
          >
            <Text style={styles.submitButtonText}>
              {preguntaActual === mockQuiz.preguntas.length - 1 ? 'Finalizar' : 'Siguiente'}
            </Text>
          </TouchableOpacity>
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
  },
  completedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  completedTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  completedSubtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  
  // Estilos del Encabezado de Progreso
  progressHeader: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 20,
    marginBottom: 20,
    borderRadius: 15,
    marginHorizontal: 15,
    marginTop: 35,
    borderWidth: 2,
    borderColor: '#FFC928',
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  questionCountText: {
    fontSize: 16,
    color: 'black',
    fontWeight: 'bold',
  },
  timerText: {
    fontSize: 14,
    color: '#FF6B6B',
    fontWeight: 'bold',
  },
  topicText: {
    fontSize: 14,
    color: '#052450',
    fontWeight: '600',
    marginBottom: 10,
  },
  progressBarBackground: {
    height: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FFC928',
    borderRadius: 5,
  },

  // Estilos del Contenedor de la Pregunta
  questionContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    marginHorizontal: 15,
    padding: 25,
    borderWidth: 2,
    borderColor: '#FFC928',
    flex: 0,
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 15,
    lineHeight: 28,
  },
  puntajeText: {
    fontSize: 14,
    color: '#FFC928',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'right',
  },
  
  // Estilos de las Opciones de Respuesta
  optionsContainer: {
    marginBottom: 10,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 18,
    borderRadius: 10,
    marginVertical: 8,
    borderWidth: 2,
    borderColor: 'rgba(255, 201, 40, 0.3)',
  },
  optionSelected: {
    borderColor: '#FFC928',
    backgroundColor: 'rgba(255, 201, 40, 0.1)',
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFC928',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  radioFill: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFC928',
  },
  optionText: {
    fontSize: 16,
    color: 'black',
    flex: 1,
    lineHeight: 20,
  },

  // Estilos de los Botones de Acción (ARREGLO: Evitar área de navegación)
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 20,
    paddingBottom: 35, // Extra padding para evitar botones del sistema
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginTop: 10,
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 107, 107, 0.9)',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  submitButton: {
    backgroundColor: '#FFC928',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: 'rgba(255, 201, 40, 0.5)',
  },
  submitButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});