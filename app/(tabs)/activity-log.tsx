import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type LogEntry = {
  id: string;
  action: string;
  user?: string;
  role?: string;
  time: string;
};

export default function ActivityLog() {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const loadLogs = async () => {
    const stored = await AsyncStorage.getItem("crmActivityLog");
    setLogs(stored ? JSON.parse(stored) : []);
  };

  useFocusEffect(
    useCallback(() => {
      loadLogs();
    }, [])
  );

  const clearLogs = async () => {
    Alert.alert("Confirm", "Clear all activity logs?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem("crmActivityLog");
          setLogs([]);
        },
      },
    ]);
  };

  const badgeColor = (action: string) => {
    const a = action.toLowerCase();
    if (a.includes("logged in")) return "#22c55e";      // green
    if (a.includes("logged out")) return "#ef4444";     // red
    if (a.includes("added user")) return "#3b82f6";     // blue
    if (a.includes("removed user")) return "#f59e0b";   // amber
    if (a.includes("promoted")) return "#9333ea";       // purple
    if (a.includes("demoted")) return "#a3e635";        // lime
    if (a.includes("deactivated")) return "#fb7185";    // rose
    if (a.includes("approved")) return "#10b981";       // teal
    if (a.includes("rejected")) return "#f97316";       // orange
    return "#64748b"; // slate (default)
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📜 Activity Log</Text>

      {logs.length > 0 ? (
        <>
          <FlatList
            data={logs}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.logCard}>
                <View style={[styles.badge, { backgroundColor: badgeColor(item.action) }]}>
                  <Text style={styles.badgeText}>
                    {item.action.replace("User ", "")}
                  </Text>
                </View>

                <Text style={styles.logText}>
                  👤 {item.user || "Unknown"}
                  {item.role ? <Text style={styles.role}> — {item.role}</Text> : null}
                </Text>

                <Text style={styles.time}>🕒 {item.time}</Text>
              </View>
            )}
          />

          <TouchableOpacity style={styles.clearButton} onPress={clearLogs}>
            <Text style={styles.clearButtonText}>🗑️ Clear All Logs</Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text style={styles.emptyText}>No activity yet.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117", padding: 20 },
  title: { fontSize: 26, fontWeight: "bold", color: "#61dafb", marginBottom: 20, textAlign: "center" },
  logCard: { backgroundColor: "#161b22", padding: 14, borderRadius: 10, marginBottom: 10 },
  badge: { alignSelf: "flex-start", paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, marginBottom: 8 },
  badgeText: { color: "#0d1117", fontWeight: "bold" },
  logText: { color: "#fff", fontSize: 16 },
  role: { color: "#61dafb", fontWeight: "bold" },
  time: { color: "gray", fontSize: 12, marginTop: 6 },
  emptyText: { color: "gray", fontSize: 16, textAlign: "center", marginTop: 50 },
  clearButton: { backgroundColor: "#ef4444", padding: 12, borderRadius: 8, alignItems: "center", marginTop: 15 },
  clearButtonText: { color: "#fff", fontWeight: "bold" },
});

