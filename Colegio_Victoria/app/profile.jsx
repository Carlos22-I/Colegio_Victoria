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

export default function ProfileScreen() {
  const user = {
    profilePicture: 'https://i.pravatar.cc/150?img=5',
    firstName: 'ELIANA',
    lastName: 'HUAMAN',
    points: 1500,
    tasksCompleted: 6,
    rank: 4,
    fullName: 'Eliana Huaman Torres',
    dni: '93201836',
    role: 'Estudiante',
    age: 15,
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
        {/* Botón Atrás */}
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>← Volver</Text>
        </TouchableOpacity>

        {/* Sección Superior */}
        <View style={styles.profileHeader}>
          <Image source={{ uri: user.profilePicture }} style={styles.profileImage} />
          <Text style={styles.userName}>{user.firstName}</Text>
          <Text style={styles.userName}>{user.lastName}</Text>
        </View>

        {/* Estadísticas */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user.points}</Text>
            <Text style={styles.statLabel}>Puntos</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user.tasksCompleted}</Text>
            <Text style={styles.statLabel}>Tareas{"\n"}Completas</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user.rank}</Text>
            <Text style={styles.statLabel}>Puesto</Text>
          </View>
        </View>

        {/* Información Personal */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Información Personal</Text>
          <Text style={styles.infoText}>Nombre: {user.fullName}</Text>
          <Text style={styles.infoText}>DNI: {user.dni}</Text>
          <Text style={styles.infoText}>Rol: {user.role}</Text>
          <Text style={styles.infoText}>Edad: {user.age} años</Text>
        </View>

        {/* Logo al final */}
        <Image
        source={require("../assets/logo.png")}
        style={styles.bottomLogo}
        resizeMode="contain"
        />        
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
    paddingTop: Platform.OS === 'android' ? 25 : 0,
    alignItems: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginTop: 10,
    marginBottom: 10,
    padding: 10,
  },
  backButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
  profileHeader: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 5,
    borderColor: 'white',
    marginBottom: 15,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    paddingVertical: 20,
    marginVertical: 20,
    borderWidth: 2,
    borderColor: '#FFC928',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
  },
  separator: {
    width: 2,
    backgroundColor: 'white',
    marginVertical: 5,
  },
  infoContainer: {
    width: '90%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    padding: 20,
    marginTop: 10,
    borderWidth: 2,
    borderColor: '#FFC928',
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
    textAlign: 'center',
  },
  infoText: {
    fontSize: 16,
    color: 'white',
    marginBottom: 8,
    fontWeight: '500',
  },
  bottomLogo: {
    width: 150,
    height: 60,
    marginTop: 'auto',
    marginBottom: 20,
},
});