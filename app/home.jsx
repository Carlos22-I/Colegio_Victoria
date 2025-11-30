import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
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

const { width } = Dimensions.get('window');

const menuItems = [
  { key: 'temario', text: 'Temario', emoji: '📚', color: '#FFC928' },
  { key: 'quiz', text: 'Quiz', emoji: '❓', color: '#FFC928' },
  { key: 'estadisticas', text: 'Estadísticas', emoji: '📊', color: '#FFC928' },
  { key: 'top', text: 'Top', emoji: '🏆', color: '#FFC928' },
];

export default function Home() {
  const handlePress = (key) => {
    if (key === 'temario') {
      router.push('/temario');
    } else if (key === 'quiz') {
      router.push('/quiz');
    } else {
      console.log(`Navegando a: ${key}`);
      alert(`Próximamente: ${key}`);
    }
  };

  const handleExit = () => {
    router.push('/');
  };

  const handleProfile = () => {
    router.push('/profile');
  };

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
              source={{ uri: 'https://i.pravatar.cc/150?img=5' }} 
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