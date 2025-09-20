import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type User = {
  id: string;
  name: string;
  role: "Admin" | "Manager" | "Tenant";
};

export default function SuperAdmin() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);

  const loadUsers = async () => {
    const stored = await AsyncStorage.getItem("crmUsers");
    if (stored) {
      setUsers(JSON.parse(stored));
    } else {
      setUsers([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadUsers();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛠️ Super Admin Panel</Text>

      {/* Manage Users */}
      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => router.push("/manage-users")}
      >
        <Text style={styles.buttonText}>👥 Manage Users</Text>
      </TouchableOpacity>

      {/* Activity Log */}
      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => router.push("/activity-log")}
      >
        <Text style={styles.buttonText}>📜 Activity Log</Text>
      </TouchableOpacity>

      {/* Settings */}
      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => router.push("/settings")}
      >
        <Text style={styles.buttonText}>⚙️ System Settings</Text>
      </TouchableOpacity>

      {/* Live Stats */}
      <View style={styles.statsBox}>
        <Text style={styles.statsTitle}>📊 System Stats</Text>
        <Text style={styles.statsText}>Users: {users.length}</Text>
        <Text style={styles.statsText}>
          Admins: {users.filter((u) => u.role === "Admin").length}
        </Text>
        <Text style={styles.statsText}>
          Managers: {users.filter((u) => u.role === "Manager").length}
        </Text>
        <Text style={styles.statsText}>
          Tenants: {users.filter((u) => u.role === "Tenant").length}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117", padding: 20 },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#61dafb",
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  secondaryButton: { backgroundColor: "#1f2937" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  statsBox: {
    backgroundColor: "#161b22",
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#61dafb",
    marginBottom: 10,
  },
  statsText: { color: "#fff", fontSize: 16, marginBottom: 5 },
});











