import { View, Text, Button, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function HomeScreen() {
  const { user } = useLocalSearchParams<{ user?: string }>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, {user || "Guest"}!</Text>
      <View style={{ marginTop: 12 }}>
        <Button title="Contact" onPress={() => router.push("/contact")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16 },
  title: { fontSize: 20, fontWeight: "600" },
});
