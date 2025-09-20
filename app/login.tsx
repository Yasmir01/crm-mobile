import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { addLog } from "./utils/logger";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadSavedEmail = async () => {
      const savedEmail = await AsyncStorage.getItem("savedEmail");
      if (savedEmail) {
        setEmail(savedEmail);
        setRememberMe(true);
      }
    };
    loadSavedEmail();
  }, []);

  const isValidEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password.");
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Error", "Please enter a valid email address.");
      return;
    }

    if (email === "test@crm.com" && password === "1234") {
      if (rememberMe) {
        await AsyncStorage.setItem("userToken", "dummy-token");
        await AsyncStorage.setItem("savedEmail", email);
      } else {
        await AsyncStorage.setItem("userToken", "dummy-token");
        await AsyncStorage.removeItem("savedEmail");
      }

      // 🔥 log login
      await addLog({ action: "User Logged In", user: email });

      router.replace("/(tabs)/dashboard");
    } else {
      Alert.alert("Invalid Credentials", "Email or password is incorrect.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔑 CRM Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#999"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <View style={styles.rememberContainer}>
        <Switch
          value={rememberMe}
          onValueChange={setRememberMe}
          thumbColor={rememberMe ? "#61dafb" : "#ccc"}
        />
        <Text style={styles.rememberText}>Remember Me</Text>
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/forgot-password")}>
        <Text style={styles.forgotPassword}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/signup")}>
        <Text style={styles.signupLink}>Don’t have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0d1117" },
  title: { fontSize: 26, fontWeight: "bold", color: "#61dafb", marginBottom: 30 },
  input: {
    width: "80%",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: "#1f2937",
    color: "#fff",
  },
  loginButton: {
    backgroundColor: "#61dafb",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 10,
  },
  loginText: { color: "#0d1117", fontWeight: "bold", fontSize: 16 },
  rememberContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  rememberText: { color: "#fff", marginLeft: 8, fontSize: 14 },
  forgotPassword: {
    color: "#61dafb",
    marginTop: 15,
    textDecorationLine: "underline",
    fontSize: 14,
  },
  signupLink: {
    color: "#61dafb",
    marginTop: 20,
    textDecorationLine: "underline",
    fontSize: 14,
  },
});




















