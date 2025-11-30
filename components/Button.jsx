import { TouchableOpacity, Text } from "react-native";

export default function Button({ title, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "#FFC928",
        padding: 12,  //Altura
        borderRadius: 20, //Bordes
        alignItems: "center",
        marginTop: 10,
      }}
    >
      <Text style={{ color: "#000000", fontSize: 18 }}>{title}</Text>
    </TouchableOpacity>
  );
}
