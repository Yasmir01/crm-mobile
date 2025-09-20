import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AuthGuard from "../authGuard"; // ✅ fixed relative path

export default function Dashboard() {
  return (
    <AuthGuard>
      <View style={styles.container}>
        <Text style={styles.text}>📊 Dashboard</Text>
      </View>
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0d1117",
  },
  text: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#61dafb",
  },
});




