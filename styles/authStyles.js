import { StyleSheet } from "react-native";

export default StyleSheet.create({

  gradientBackground: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
  },

  container: {
    
    flex: 1,
    padding: 25,
    justifyContent: "center",
  },
/*Personalizacion de los Titulos */
  title: {
    color: "#ffffffff",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },

        /* NUEVO GRUPO PARA INPUTS */
        inputGroup: {
            marginBottom: 10,
        },

        inputLabel: {
            fontSize: 16,
            marginBottom: 5,
            color: "#ffffffff",     // Cambia color del texto: Nombre, Apellido, etc.
            fontWeight: "600",
        },

        inputBox: {
            backgroundColor: "#f9f9f9cd",   // Fondo del input
            borderWidth: 2,
            borderColor: "#f9f9f9cd",       // Color del borde
            borderRadius: 10,
            padding: 12,
            fontSize: 16,
            color: "#1B2631",             // Color del texto dentro del input
        },

        
  link: {
    color: "#0077cc",
    marginTop: 15,
    textAlign: "center",
  },
/*Espacion entre el button y el enlace de registro */
  registerRow: {
    marginTop: 20,
  },
/*Espacion entre el button y las opciones de eleccion */
  roleContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },
/*Distancion de las opcion al circulo */
  roleOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
/*Personalicacion de opciones "docente o alumno "*/
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ffffffff",
  },
/* Color del boton*/
  radioSelected: {
    backgroundColor: "#ffffffff",
  },
});
