import { View, Text, TouchableOpacity, Alert, Image } from "react-native";
import { useState } from "react";
import { Link, router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import Input from "../components/Input";
import Button from "../components/Button";
import authStyles from "../styles/authStyles";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [dni, setDni] = useState("");

  const handleLogin = () => {
    // (Temporal) Luego se reemplaza con conexión al backend
    if (usuario === "" || dni === "") {
      Alert.alert("Error", "Completa todos los campos.");
      return;
    }

    // Simulación momentánea
    router.push("/menu");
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

        <Input label="Nombre de usuario" value={usuario} onChangeText={setUsuario} />
        <Input label="DNI" value={dni} onChangeText={setDni} keyboardType="number-pad" />

        <Button title="Ingresar" onPress={handleLogin} />

        <TouchableOpacity style={authStyles.registerRow}>
          <Link href="/register" style={authStyles.link}>
            ¿No tienes cuenta? Regístrate
          </Link>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}
