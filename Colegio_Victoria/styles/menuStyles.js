import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },

  link: {
    color: "#0077cc",
    marginTop: 15,
    textAlign: "center",
  },

  registerRow: {
    marginTop: 20,
  },

  roleContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },

  roleOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#555",
  },

  radioSelected: {
    backgroundColor: "#fdfeffff",
  },
});
