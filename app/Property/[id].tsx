import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

const propertyData = {
  "101": { name: "Maple Apartments", units: 12, occupancy: "85%" },
  "102": { name: "Lakeside Villas", units: 8, occupancy: "100%" },
  "103": { name: "Downtown Lofts", units: 20, occupancy: "65%" },
};

export default function PropertyDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const property = propertyData[id as keyof typeof propertyData];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Property Details</Text>
      {property ? (
        <>
          <Text style={styles.item}>Name: {property.name}</Text>
          <Text style={styles.item}>Units: {property.units}</Text>
          <Text style={styles.item}>Occupancy: {property.occupancy}</Text>
        </>
      ) : (
        <Text style={styles.item}>Property not found</Text>
      )}

      <View style={{ marginTop: 20 }}>
        <Button title="⬅ Back to Properties" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0d1117" },
  title: { fontSize: 26, fontWeight: "bold", color: "#61dafb", marginBottom: 20 },
  item: { fontSize: 18, color: "#fff", marginBottom: 10 },
});

