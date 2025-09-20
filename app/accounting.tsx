import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import AuthGuard from "./authGuard";

const transactions = [
  { id: "1", type: "Rent", amount: "$1,200", date: "Sep 1, 2025" },
  { id: "2", type: "Late Fee", amount: "$50", date: "Sep 5, 2025" },
  { id: "3", type: "Maintenance Expense", amount: "-$300", date: "Sep 10, 2025" },
];

export default function Accounting() {
  return (
    <AuthGuard>
      <View style={styles.container}>
        <Text style={styles.title}>💵 Accounting</Text>
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.type}>{item.type}</Text>
              <Text style={styles.amount}>{item.amount}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          )}
        />
      </View>
    </AuthGuard>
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
  type: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  amount: { color: "#61dafb", fontSize: 16 },
  date: { color: "gray", fontSize: 14 },
});
