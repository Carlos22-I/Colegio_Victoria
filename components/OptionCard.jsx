import { View, Text, Image, TouchableOpacity } from "react-native";

export default function OptionCard({ title, image }) {
  return (
    <TouchableOpacity
      style={{
        backgroundColor: "#f9f9f9",
        borderRadius: 12,
        marginBottom: 20,
        padding: 15,
        elevation: 2,
      }}
    >
      <Image
        source={image}
        style={{ width: "100%", height: 120, borderRadius: 10 }}
        resizeMode="cover"
      />
      <Text style={{ marginTop: 10, fontSize: 18, textAlign: "center" }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
