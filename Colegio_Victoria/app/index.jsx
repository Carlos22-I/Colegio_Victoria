import { LinearGradient } from "expo-linear-gradient";
import { Link, router } from "expo-router";
import * as SecureStore from 'expo-secure-store';
import { useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";
import API from "../app/services/api";
import Button from "../components/Button";
import Input from "../components/Input";
import authStyles from "../styles/authStyles";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [dni, setDni] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (usuario === "" || dni === "") {
      Alert.alert("Error", "Completa todos los campos.");
      return;
    }

    setLoading(true);

    try {
      console.log('🔐 Intentando login con backend real...');
      
      const response = await API.post('/auth/login', {
        username: usuario,
        dni: dni
      });

      if (response.status === 200) {
        console.log('✅ Login exitoso:', response.data);
        
        // Guardar datos del usuario real
        const userData = {
          id: response.data.id,
          nombres: response.data.nombres,
          apellidos: response.data.apellidos, 
          nombreUsuario: response.data.nombreUsuario,
          rol: response.data.rol,
          dni: response.data.dni,
          edad: response.data.edad
        };
        
        await SecureStore.setItemAsync('userData', JSON.stringify(userData));
        await SecureStore.setItemAsync('userId', userData.id.toString());
        
        console.log('💾 Datos guardados:', userData);
        
        Alert.alert("Éxito", `Bienvenido ${userData.nombres} ${userData.apellidos}`);
        router.replace("/home");
      }
    } catch (error) {
      console.error('❌ Login error:', error);
      Alert.alert("Error", error.response?.data || "Error en el login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={["#05A42E", "#052450"]}
      style={authStyles.gradientBackground}
    >
      <Image
        source={require("../assets/Fondo.png")}
        style={{
          position: "absolute",
          bottom: -20,
          right: -10,
          width: 370,
          height: 250,
          opacity: 0.50,
        }}
        resizeMode="contain"
      />
    
      <View style={authStyles.container}>
        <Image
          source={require("../assets/logo.png")}
          style={{ width: 300, height: 120, alignSelf: "center", marginBottom: 10 }}
          resizeMode="contain"
        />
        
        <Text style={authStyles.title}>Iniciar Sesión</Text>

        <Input 
          label="Nombre de usuario" 
          value={usuario} 
          onChangeText={setUsuario} 
        />
        <Input 
          label="DNI" 
          value={dni} 
          onChangeText={setDni} 
          keyboardType="number-pad" 
        />

        <Button 
          title={loading ? "Cargando..." : "Ingresar"} 
          onPress={handleLogin}
          disabled={loading}
        />

        <TouchableOpacity style={authStyles.registerRow}>
          <Link href="/register" style={authStyles.link}>
            ¿No tienes cuenta? Regístrate
          </Link>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}