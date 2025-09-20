import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

const tenants = [
  { id: "1", name: "Alice Johnson", status: "Current", balance: "$0" },
  { id: "2", name: "Bob Smith", status: "Current", balance: "$350" },
  { id: "3", name: "Carla Perez", status: "Past Due", balance: "$1,200" },
];

export default function Tenants() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👥 Tenants</Text>
      <FlatList
        data={tenants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push(`/tenant/${item.id}`)}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.status}>{item.status}</Text>
            <Text style={styles.balance}>Balance: {item.balance}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0d1117" },
  title: {
    fontSize: 24,
    color: "#61dafb",
    marginBottom: 20,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#161b22",
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
  },
  name: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  status: { color: "gray", fontSize: 14 },
  balance: { color: "#61dafb", fontSize: 14 },
});


