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

type Log = {
  id: string;
  action: string;
  user: string;
  role: string;
  time: string;
};

export default function ActivityLog() {
  const [logs, setLogs] = useState<Log[]>([]);

  const loadLogs = async () => {
    const stored = await AsyncStorage.getItem("crmActivityLog");
    if (stored) {
      setLogs(JSON.parse(stored));
    } else {
      setLogs([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadLogs();
    }, [])
  );

  const clearLogs = async () => {
    Alert.alert("Confirm", "Are you sure you want to clear all logs?", [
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
                <Text style={styles.logText}>
                  {item.action}: <Text style={styles.user}>{item.user}</Text> (
                  {item.role})
                </Text>
                <Text style={styles.time}>{item.time}</Text>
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
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#61dafb",
    marginBottom: 20,
    textAlign: "center",
  },
  logCard: {
    backgroundColor: "#161b22",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  logText: { color: "#fff", fontSize: 16 },
  user: { color: "#61dafb", fontWeight: "bold" },
  time: { color: "gray", fontSize: 12, marginTop: 4 },
  emptyText: {
    color: "gray",
    fontSize: 16,
    textAlign: "center",
    marginTop: 50,
  },
  clearButton: {
    backgroundColor: "#ef4444",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },
  clearButtonText: { color: "#fff", fontWeight: "bold" },
});


