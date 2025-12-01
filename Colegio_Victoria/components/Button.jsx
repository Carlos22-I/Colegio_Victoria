import { Text, TouchableOpacity } from "react-native";

export default function Button({ title, onPress, disabled = false }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={{
        backgroundColor: disabled ? "#CCCCCC" : "#FFC928",
        padding: 12,
        borderRadius: 20,
        alignItems: "center",
        marginTop: 10,
        opacity: disabled ? 0.6 : 1,
      }}
    >
      <Text style={{ 
        color: disabled ? "#666666" : "#000000", 
        fontSize: 18,
        fontWeight: "bold"
      }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}