import { LinearGradient } from "expo-linear-gradient";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Alert, Image, Text, TouchableOpacity, View } from "react-native";
import API from '../app/services/api';
import Button from "../components/Button";
import Input from "../components/Input";
import authStyles from "../styles/authStyles";

export default function Register() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [usuario, setUsuario] = useState("");
  const [dni, setDni] = useState("");
  const [edad, setEdad] = useState("");
  const [rol, setRol] = useState("alumno");
  const [claveDocente, setClaveDocente] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nombre || !apellido || !usuario || !dni || !edad) {
      Alert.alert("Error", "Todos los campos son obligatorios.");
      return;
    }

    setLoading(true);

    try {
      const registerData = {
        nombres: nombre,
        apellidos: apellido,
        nombreUsuario: usuario,
        dni: dni,
        edad: parseInt(edad),
        rol: rol
      };

      if (rol === "docente") {
        if (!claveDocente) {
          Alert.alert("Error", "La clave docente es requerida para docentes.");
          setLoading(false);
          return;
        }
        registerData.claveDocente = claveDocente;
      }

      console.log('📝 Enviando registro al backend...');
      const response = await API.post('/auth/register', registerData);

      if (response.status === 200) {
        Alert.alert("Éxito", "Registro completado exitosamente");
        router.replace("/");
      }
    } catch (error) {
      console.error('❌ Register error:', error);
      Alert.alert("Error", error.response?.data || "Error en el registro");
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
        
        <Text style={authStyles.title}>Registro</Text>

        <Input label="Nombre" value={nombre} onChangeText={setNombre} />
        <Input label="Apellido" value={apellido} onChangeText={setApellido} />
        <Input label="Nombre de usuario" value={usuario} onChangeText={setUsuario} />
        <Input label="DNI" value={dni} onChangeText={setDni} keyboardType="number-pad" />
        <Input label="Edad" value={edad} onChangeText={setEdad} keyboardType="number-pad" />

        {/* Selección de rol */}
        <View style={authStyles.roleContainer}>
          <TouchableOpacity onPress={() => setRol("alumno")} style={authStyles.roleOption}>
            <View style={[authStyles.radio, rol === "alumno" && authStyles.radioSelected]} />
            <Text style={authStyles.roleText}>Alumno</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setRol("docente")} style={authStyles.roleOption}>
            <View style={[authStyles.radio, rol === "docente" && authStyles.radioSelected]} />
            <Text style={authStyles.roleText}>Docente</Text>
          </TouchableOpacity>
        </View>

        {rol === "docente" && (
          <Input
            label="Clave docente"
            value={claveDocente}
            onChangeText={setClaveDocente}
            placeholder="Formato: A1ab"
          />
        )}

        <Button 
          title={loading ? "Registrando..." : "Registrar"} 
          onPress={handleRegister}
          disabled={loading}
        />

        <TouchableOpacity style={authStyles.registerRow}>
          <Link href="/" style={authStyles.link}>
            ¿Ya tienes cuenta? Inicia sesión
          </Link>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}