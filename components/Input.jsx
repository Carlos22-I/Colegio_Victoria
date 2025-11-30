import { View, Text, TextInput } from "react-native";
import authStyles from "../styles/authStyles";

export default function Input({ label, ...props }) {
  return (
    <View style={authStyles.inputGroup}>
      <Text style={authStyles.inputLabel}>{label}</Text>

      <TextInput
        style={authStyles.inputBox}
        placeholderTextColor="#000000ff"
        {...props}
      />
    </View>
  );
}
