import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import {
    Dimensions,
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

// Datos mock de estadísticas
const mockStats = {
  usuario: {
    nombre: 'Eliana Huaman',
    puntosTotales: 1500,
    nivel: 'Intermedio',
    avatar: 'https://i.pravatar.cc/100?img=5'
  },
  progreso: {
    temasCompletados: 3,
    totalTemas: 8,
    porcentajeCompletado: 37,
    rachaActual: 5,
    mejorRacha: 12
  },
  quizzes: {
    completados: 15,
    puntajePromedio: 75,
    mejorPuntaje: 95,
    tiempoPromedio: '4:30'
  },
  distribucion: {
    excelente: 3,
    bueno: 7,
    regular: 4,
    necesitaMejorar: 1
  }
};

export default function EstadisticasScreen() {
  const [stats, setStats] = useState(mockStats);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userDataString = await SecureStore.getItemAsync('userData');
      if (userDataString) {
        const user = JSON.parse(userDataString);
        setUserData(user);
        // Actualizar nombre en stats
        setStats(prev => ({
          ...prev,
          usuario: {
            ...prev.usuario,
            nombre: `${user.nombres} ${user.apellidos}`
          }
        }));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleBack = () => {
    router.back();
  };

  const getNivelColor = (nivel) => {
    switch (nivel.toLowerCase()) {
      case 'principiante': return '#FF6B6B';
      case 'intermedio': return '#FFC928';
      case 'avanzado': return '#4CAF50';
      case 'experto': return '#2196F3';
      default: return '#FFC928';
    }
  };

  return (
    <LinearGradient colors={["#05A42E", "#052450"]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={require("../assets/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Título */}
        <Text style={styles.title}>Mis Estadísticas</Text>

        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          
          {/* Tarjeta de Usuario */}
          <View style={styles.userCard}>
            <View style={styles.userInfo}>
              <Image 
                source={{ uri: stats.usuario.avatar }} 
                style={styles.avatar} 
              />
              <View style={styles.userDetails}>
                <Text style={styles.userName}>{stats.usuario.nombre}</Text>
                <View style={[
                  styles.nivelBadge,
                  { backgroundColor: getNivelColor(stats.usuario.nivel) }
                ]}>
                  <Text style={styles.nivelText}>{stats.usuario.nivel}</Text>
                </View>
              </View>
            </View>
            <View style={styles.puntosContainer}>
              <Text style={styles.puntosLabel}>Puntos Totales</Text>
              <Text style={styles.puntosValue}>{stats.usuario.puntosTotales}</Text>
            </View>
          </View>

          {/* Progreso General */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Progreso General</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.progreso.temasCompletados}/{stats.progreso.totalTemas}</Text>
                <Text style={styles.statLabel}>Temas Completados</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.progreso.porcentajeCompletado}%</Text>
                <Text style={styles.statLabel}>Progreso Total</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.progreso.rachaActual} días</Text>
                <Text style={styles.statLabel}>Racha Actual</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.progreso.mejorRacha} días</Text>
                <Text style={styles.statLabel}>Mejor Racha</Text>
              </View>
            </View>
          </View>

          {/* Rendimiento en Quizzes */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Rendimiento en Quizzes</Text>
            <View style={styles.quizStats}>
              <View style={styles.quizStat}>
                <Text style={styles.quizStatValue}>{stats.quizzes.completados}</Text>
                <Text style={styles.quizStatLabel}>Quizzes Completados</Text>
              </View>
              <View style={styles.quizStat}>
                <Text style={styles.quizStatValue}>{stats.quizzes.puntajePromedio}%</Text>
                <Text style={styles.quizStatLabel}>Puntaje Promedio</Text>
              </View>
              <View style={styles.quizStat}>
                <Text style={styles.quizStatValue}>{stats.quizzes.mejorPuntaje}%</Text>
                <Text style={styles.quizStatLabel}>Mejor Puntaje</Text>
              </View>
            </View>
          </View>

          {/* Distribución de Resultados */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Distribución de Resultados</Text>
            <View style={styles.distributionContainer}>
              <View style={styles.distributionItem}>
                <View style={[styles.distributionBar, { backgroundColor: '#4CAF50', width: '100%' }]} />
                <Text style={styles.distributionLabel}>Excelente ({stats.distribucion.excelente})</Text>
              </View>
              <View style={styles.distributionItem}>
                <View style={[styles.distributionBar, { backgroundColor: '#FFC928', width: '70%' }]} />
                <Text style={styles.distributionLabel}>Bueno ({stats.distribucion.bueno})</Text>
              </View>
              <View style={styles.distributionItem}>
                <View style={[styles.distributionBar, { backgroundColor: '#FF9800', width: '40%' }]} />
                <Text style={styles.distributionLabel}>Regular ({stats.distribucion.regular})</Text>
              </View>
              <View style={styles.distributionItem}>
                <View style={[styles.distributionBar, { backgroundColor: '#F44336', width: '10%' }]} />
                <Text style={styles.distributionLabel}>Necesita Mejorar ({stats.distribucion.necesitaMejorar})</Text>
              </View>
            </View>
          </View>

          {/* Logros Recientes */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Logros Recientes</Text>
            <View style={styles.achievements}>
              <View style={styles.achievement}>
                <Text style={styles.achievementIcon}>🏆</Text>
                <Text style={styles.achievementText}>Quiz Master</Text>
              </View>
              <View style={styles.achievement}>
                <Text style={styles.achievementIcon}>🔥</Text>
                <Text style={styles.achievementText}>Racha de 5 días</Text>
              </View>
              <View style={styles.achievement}>
                <Text style={styles.achievementIcon}>📚</Text>
                <Text style={styles.achievementText}>3 temas completados</Text>
              </View>
            </View>
          </View>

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
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  logo: {
    width: 150,
    height: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 35, // Espacio para navegación
  },
  userCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FFC928',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#FFC928',
  },
  userDetails: {
    marginLeft: 15,
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#052450',
    marginBottom: 5,
  },
  nivelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  nivelText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  puntosContainer: {
    alignItems: 'center',
  },
  puntosLabel: {
    fontSize: 12,
    color: 'rgba(5, 66, 80, 0.7)',
    marginBottom: 5,
  },
  puntosValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#052450',
  },
  section: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FFC928',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#052450',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: 'rgba(5, 66, 80, 0.05)',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(5, 66, 80, 0.1)',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#052450',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(5, 66, 80, 0.7)',
    textAlign: 'center',
  },
  quizStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quizStat: {
    alignItems: 'center',
    flex: 1,
  },
  quizStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#052450',
    marginBottom: 5,
  },
  quizStatLabel: {
    fontSize: 12,
    color: 'rgba(5, 66, 80, 0.7)',
    textAlign: 'center',
  },
  distributionContainer: {
    marginTop: 10,
  },
  distributionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  distributionBar: {
    height: 20,
    borderRadius: 10,
    marginRight: 10,
    minWidth: 30,
  },
  distributionLabel: {
    fontSize: 14,
    color: '#052450',
    fontWeight: '500',
  },
  achievements: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  achievement: {
    alignItems: 'center',
    flex: 1,
  },
  achievementIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  achievementText: {
    fontSize: 12,
    color: '#052450',
    textAlign: 'center',
    fontWeight: '500',
  },
});