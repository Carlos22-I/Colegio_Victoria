import { LinearGradient } from 'expo-linear-gradient';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import API from '../app/services/api'; // ✅ AGREGAR ESTE IMPORT
import OfflineBanner from '../components/OfflineBanner';

// Datos mock del ranking - temporal hasta conectar con backend
const mockTopUsers = [
  { rank: 1, name: 'Miriam Sutta', points: 3400, medal: '🥇' },
  { rank: 2, name: 'Rebeca Altamirano', points: 3100, medal: '🥈' },
  { rank: 3, name: 'Maria Medrano Mendoza', points: 2600, medal: '🥉' },
  { rank: 4, name: 'Eliana Huaman', points: 1500, medal: '' },
  { rank: 5, name: 'Daysi Mendoza', points: 1300, medal: '' },
  { rank: 6, name: 'Nayda Cardenas', points: 900, medal: '' },
  { rank: 7, name: 'Penelope Castro', points: 800, medal: '' },
  { rank: 8, name: 'Yessica Sanchez', points: 700, medal: '' },
  { rank: 9, name: 'Claudia Navarro', points: 600, medal: '' },
  { rank: 10, name: 'Teresa Concha', points: 500, medal: '' },
];

export default function TopScreen() {
  const [topUsers, setTopUsers] = useState(mockTopUsers);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    loadTopUsers();
    loadUserData();
  }, []);

  const loadTopUsers = async () => {
    try {
      console.log('🏆 Cargando ranking desde backend...');
      const response = await API.get('/estudiantes/top');
      
      // Transformar datos del backend al formato que espera el frontend
      const transformedData = response.data.map((estudiante, index) => ({
        rank: index + 1,
        name: `${estudiante.usuario?.nombres} ${estudiante.usuario?.apellidos}` || 'Usuario',
        points: estudiante.puntos || 0,
        medal: index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : ''
      }));
      
      setTopUsers(transformedData);
    } catch (error) {
      console.error('❌ Error cargando ranking:', error);
      // Mantener datos mock como fallback
      setTopUsers(mockTopUsers);
    }
  };

  const loadUserData = async () => {
    try {
      const userDataString = await SecureStore.getItemAsync('userData');
      if (userDataString) {
        setUserData(JSON.parse(userDataString));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const getUserRank = () => {
    // En una implementación real, esto vendría del backend
    // Por ahora usamos mock
    return { rank: 10, points: 500 };
  };

  const userRank = getUserRank();

  return (
    <LinearGradient colors={["#05A42E", "#052450"]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <OfflineBanner /> {/* ← Agrega esta línea */}
        {/* Header con Logo */}
        <View style={styles.header}>
          <Image
            source={require("../assets/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Título Principal */}
        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>Top de quemix</Text>
          <Text style={styles.trophyIcon}>🏆🏆🏆</Text>
        </View>

        {/* Mi Posición (si el usuario está en el ranking) */}
        {userRank && (
          <View style={styles.myPositionContainer}>
            <Text style={styles.myPositionTitle}>Mi Posición</Text>
            <View style={styles.myPositionCard}>
              <View style={styles.rankContainer}>
                <Text style={styles.rankText}>{userRank.rank}</Text>
              </View>
              <Text style={styles.myNameText}>
                {userData ? `${userData.nombres} ${userData.apellidos}` : 'Tú'}
              </Text>
              <Text style={styles.myPointsText}>{userRank.points} ptos</Text>
            </View>
          </View>
        )}

        {/* Lista del Top 10 */}
        <ScrollView 
          style={styles.listContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.listContent}>
            {topUsers.map((user) => (
              <View
                key={user.rank}
                style={[
                  styles.userItem,
                  user.rank <= 3 && styles.podiumItem,
                  user.rank === userRank?.rank && styles.currentUserItem
                ]}
              >
                {/* Medalla/Número de Ranking */}
                <View style={styles.rankContainer}>
                  {user.medal ? (
                    <Text style={styles.medalText}>{user.medal}</Text>
                  ) : (
                    <View style={[
                      styles.rankCircle,
                      user.rank === userRank?.rank && styles.currentUserRank
                    ]}>
                      <Text style={styles.rankText}>{user.rank}</Text>
                    </View>
                  )}
                </View>

                {/* Nombre del Usuario */}
                <Text style={[
                  styles.nameText,
                  user.rank === userRank?.rank && styles.currentUserName
                ]}>
                  {user.name}
                </Text>

                {/* Puntos */}
                <View style={styles.pointsContainer}>
                  <Text style={styles.pointsText}>{user.points}</Text>
                  <Text style={styles.pointsLabel}>ptos</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Información Adicional */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            El ranking se actualiza cada 24 horas
          </Text>
        </View>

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
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  logo: {
    width: 150,
    height: 60,
  },
  titleContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  titleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  trophyIcon: {
    fontSize: 35,
  },
  myPositionContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  myPositionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  },
  myPositionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 201, 40, 0.9)',
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFC928',
  },
  listContainer: {
    flex: 1,
    paddingBottom: 35, // ⬅️ ESPACIO para evitar navegación
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  podiumItem: {
    borderColor: '#FFC928',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  currentUserItem: {
    borderColor: '#FF6B6B',
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
  },
  rankContainer: {
    width: 40,
    alignItems: 'center',
  },
  rankCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(5, 66, 80, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  currentUserRank: {
    backgroundColor: '#FF6B6B',
  },
  rankText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#052450',
  },
  medalText: {
    fontSize: 24,
  },
  nameText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#052450',
    marginLeft: 10,
  },
  currentUserName: {
    color: '#FF6B6B',
    fontWeight: 'bold',
  },
  myNameText: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginLeft: 10,
  },
  pointsContainer: {
    alignItems: 'flex-end',
  },
  pointsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#052450',
  },
  pointsLabel: {
    fontSize: 12,
    color: 'rgba(5, 66, 80, 0.7)',
    marginTop: 2,
  },
  myPointsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  infoContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingBottom: 25, // ⬅️ EXTRA padding
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  infoText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
  },
});