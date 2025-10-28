import { View, Text, StyleSheet } from "react-native";

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact</Text>
      <Text style={{ marginTop: 8 }}>Email: firstname.lastname@laurea.fi</Text>
      <Text>Student ID: XXXXXXX</Text>
      <Text>Course: Cross-Platform Mobile App Development</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "flex-start", padding: 24 },
  title: { fontSize: 20, fontWeight: "bold" },
});
