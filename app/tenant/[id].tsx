import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

const tenantData = {
  "1": { name: "Alice Johnson", status: "Current", balance: "$0" },
  "2": { name: "Bob Smith", status: "Current", balance: "$350" },
  "3": { name: "Carla Perez", status: "Past Due", balance: "$1,200" },
};

export default function TenantDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const tenant = tenantData[id as keyof typeof tenantData];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Tenant Details</Text>
      {tenant ? (
        <>
          <Text style={styles.item}>Name: {tenant.name}</Text>
          <Text style={styles.item}>Status: {tenant.status}</Text>
          <Text style={styles.item}>Balance: {tenant.balance}</Text>
        </>
      ) : (
        <Text style={styles.item}>Tenant not found</Text>
      )}

      <View style={{ marginTop: 20 }}>
        <Button title="⬅ Back to Tenants" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0d1117" },
  title: { fontSize: 26, fontWeight: "bold", color: "#61dafb", marginBottom: 20 },
  item: { fontSize: 18, color: "#fff", marginBottom: 10 },
});
