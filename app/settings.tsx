import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AuthGuard from "./authGuard";
import { addLog } from "./utils/logger";

export default function Settings() {
  const router = useRouter();

  const handleLogout = async () => {
    const savedEmail = await AsyncStorage.getItem("savedEmail");
    await AsyncStorage.removeItem("userToken");

    // 🔥 log logout
    await addLog({ action: "User Logged Out", user: savedEmail || "Unknown" });

    router.replace("/login");
  };

  return (
    <AuthGuard>
      <View style={styles.container}>
        <Text style={styles.title}>⚙️ Settings</Text>

        <TouchableOpacity style={styles.button} onPress={handleLogout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0d1117" },
  title: { fontSize: 24, fontWeight: "bold", color: "#61dafb", marginBottom: 30 },
  button: { backgroundColor: "#ef4444", padding: 12, borderRadius: 8 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});




