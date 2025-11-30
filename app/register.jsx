import { View, Text, TouchableOpacity, Alert, Image } from "react-native";


import { useState } from "react";
import { Link, router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import Input from "../components/Input";
import Button from "../components/Button";
import authStyles from "../styles/authStyles";

export default function Register() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [usuario, setUsuario] = useState("");
  const [dni, setDni] = useState("");
  const [rol, setRol] = useState("alumno");
  const [claveDocente, setClaveDocente] = useState("");

  const validarClaveDocente = (clave) => {
    const regex = /^[A-Z][0-9][a-d]{2}$/;
    return regex.test(clave);
  };

  const handleRegister = () => {
    if (!nombre || !apellido || !usuario || !dni) {
      Alert.alert("Error", "Todos los campos son obligatorios.");
      return;
    }

    if (rol === "docente" && !validarClaveDocente(claveDocente)) {
      Alert.alert(
        "Error",
        /*"La clave docente no cumple el formato requerido:\nLetra mayúscula + número + dos letras entre a-d."*/
      );
      return;
    }

    Alert.alert("Éxito", "Registro completado.");
    router.push("/");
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

      {/* Selección de rol */}
      <View style={authStyles.roleContainer}>
        <TouchableOpacity onPress={() => setRol("alumno")} style={authStyles.roleOption}>
          <View style={[authStyles.radio, rol === "alumno" && authStyles.radioSelected]} />
          <Text>Alumno</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setRol("docente")} style={authStyles.roleOption}>
          <View style={[authStyles.radio, rol === "docente" && authStyles.radioSelected]} />
          <Text>Docente</Text>
        </TouchableOpacity>
      </View>

      {rol === "docente" && (
        <Input
          label="Clave docente"
          value={claveDocente}
          onChangeText={setClaveDocente}
        />
      )}

      <Button title="Registrar" onPress={handleRegister} />
    </View>
    </LinearGradient>
  );
}
