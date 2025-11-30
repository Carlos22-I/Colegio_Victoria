import { View, Text, ScrollView } from "react-native";
import OptionCard from "../../components/OptionCard";
import menuStyles from "../../styles/menuStyles";

export default function Menu() {
  return (
    <ScrollView contentContainerStyle={menuStyles.container}>
      <Text style={menuStyles.title}>Menú Principal</Text>

      <OptionCard title="Opción 1" image={require("../../assets/menu/opcion1.png")} />
      <OptionCard title="Opción 2" image={require("../../assets/menu/opcion2.png")} />
      <OptionCard title="Opción 3" image={require("../../assets/menu/opcion3.png")} />
      <OptionCard title="Opción 4" image={require("../../assets/menu/opcion4.png")} />
    </ScrollView>
  );
}
