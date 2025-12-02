import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import OfflineBanner from '../components/OfflineBanner';

const { width } = Dimensions.get('window');

const menuItems = [
  { key: 'temario', text: 'Temario', emoji: '📚', color: '#FFC928' },
  { key: 'quiz', text: 'Quiz', emoji: '❓', color: '#FFC928' },
  { key: 'estadisticas', text: 'Estadísticas', emoji: '📊', color: '#FFC928' },
  { key: 'top', text: 'Top', emoji: '🏆', color: '#FFC928' },
];

export default function Home() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      console.log('🔄 Cargando datos del usuario...');
      const userDataString = await SecureStore.getItemAsync('userData');
      console.log('📦 Datos guardados:', userDataString);
      
      if (userDataString) {
        const user = JSON.parse(userDataString);
        console.log('✅ Usuario cargado:', user);
        setUserData(user);
      } else {
        console.log('❌ No hay datos de usuario');
        // Si no hay datos, redirigir al login
        router.push('/');
      }
    } catch (error) {
      console.error('❌ Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePress = (key) => {
    if (key === 'temario') {
      router.push('/temario');
    } else if (key === 'quiz') {
      router.push('/quiz'); // Lista de quizzes
    } else if (key === 'top') {
      router.push('/top'); // Ranking
    } else if (key === 'estadisticas') {
      router.push('/estadisticas'); // Nueva pantalla de estadísticas
    } else {
      console.log(`Navegando a: ${key}`);
      alert(`Próximamente: ${key}`);
    }
  };

  const handleExit = async () => {
    console.log('🚪 Saliendo...');
    // Limpiar datos de sesión
    await SecureStore.deleteItemAsync('userData');
    await SecureStore.deleteItemAsync('userId');
    router.push('/');
  };

  const handleProfile = () => {
    router.push('/profile');
  };

  // Mostrar loading mientras se cargan los datos
  if (loading) {
    return (
      <LinearGradient colors={["#05A42E", "#052450"]} style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
            <OfflineBanner /> {/* ← Agrega esta línea */}
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Cargando...</Text>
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
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleProfile}>
            <Image 
              source={{ uri: 'https://i.pravatar.cc/100?img=1' }} 
              style={styles.profileImage} 
            />
          </TouchableOpacity>
          
          {/* Logo con imagen */}
          <Image
            source={require("../assets/logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Bienvenida personalizada */}
        {userData ? (
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>
              ¡Hola, {userData.nombres} {userData.apellidos}!
            </Text>
            <Text style={styles.roleText}>
              Rol: {userData.rol}
            </Text>
          </View>
        ) : (
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>
              ¡Bienvenido!
            </Text>
            <Text style={styles.roleText}>
              Usuario no identificado
            </Text>
          </View>
        )}

        {/* Separador */}
        <View style={styles.separator} />

        {/* Grid del Menú */}
        <View style={styles.menuGrid}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[styles.menuButton, { borderColor: item.color }]}
              onPress={() => handlePress(item.key)}
            >
              <View style={styles.buttonContent}>
                <Text style={styles.buttonEmoji}>{item.emoji}</Text>
                <Text style={styles.buttonText}>{item.text}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Botón Salir */}
        <TouchableOpacity style={styles.exitButton} onPress={handleExit}>
          <Text style={styles.exitButtonText}>SALIR</Text>
        </TouchableOpacity>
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
    padding: 20,
    paddingBottom: 20,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: 'white',
  },
  logo: {
    width: 150,
    height: 60,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  welcomeText: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  roleText: {
    fontSize: 16,
    color: 'white',
    opacity: 0.8,
    marginTop: 5,
  },
  separator: {
    borderBottomWidth: 3,
    borderBottomColor: '#8A2BE2',
    borderStyle: 'dashed',
    marginHorizontal: 20,
    marginBottom: 30,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    padding: 15,
    borderWidth: 2,
    borderColor: '#FFC928',
  },
  menuButton: {
    width: (width - 80) / 2,
    height: (width - 80) / 2,
    marginBottom: 15,
    borderRadius: 12,
    borderWidth: 3,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonContent: {
    alignItems: 'center',
  },
  buttonEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  exitButton: {
    alignSelf: 'center',
    backgroundColor: '#FFC928',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
    marginTop: 30,
  },
  exitButtonText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});