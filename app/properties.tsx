import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

const properties = [
  { id: "101", name: "Maple Apartments", units: 12, occupancy: "85%" },
  { id: "102", name: "Lakeside Villas", units: 8, occupancy: "100%" },
  { id: "103", name: "Downtown Lofts", units: 20, occupancy: "65%" },
];

export default function Properties() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Properties</Text>
      <FlatList
        data={properties}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push(`/property/${item.id}`)}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.units}>Units: {item.units}</Text>
            <Text style={styles.occupancy}>Occupancy: {item.occupancy}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0d1117" },
  title: { fontSize: 24, color: "#61dafb", marginBottom: 20, fontWeight: "bold" },
  card: {
    backgroundColor: "#161b22",
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
  },
  name: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  units: { color: "gray", fontSize: 14 },
  occupancy: { color: "#61dafb", fontSize: 14 },
});

