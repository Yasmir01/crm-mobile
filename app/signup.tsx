import AsyncStorage from "@react-native-async-storage/async-storage";
import CryptoJS from "crypto-js";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import EmailInput from "../components/EmailInput";
import PasswordInput from "../components/PasswordInput";
import PasswordStrength from "../components/PasswordStrength";

const SECRET_KEY = "crm-secret-key";

type UserAccount = {
  id: string;
  email: string;
  password: string; // stored encrypted
  status: "active" | "deactivated";
  role: "user" | "superadmin";
};

export default function SignupScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSignup = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Error", "All fields are required.");
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Error", "Please enter a valid email address.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    // Encrypt password
    const encryptedPassword = CryptoJS.AES.encrypt(password, SECRET_KEY).toString();

    // Get existing accounts
    const stored = await AsyncStorage.getItem("userAccounts");
    let accounts: UserAccount[] = stored ? JSON.parse(stored) : [];

    // Check if email exists
    if (accounts.some((a) => a.email === email)) {
      Alert.alert("Error", "Email already registered.");
      return;
    }

    // Create new user
    const newUser: UserAccount = {
      id: Date.now().toString(),
      email,
      password: encryptedPassword,
      status: "active",
      role: email === "sa@crm.com" ? "superadmin" : "user",
    };

    accounts.push(newUser);
    await AsyncStorage.setItem("userAccounts", JSON.stringify(accounts));

    // Auto-login new user
    const token = "dummy-token";
    const encryptedToken = CryptoJS.AES.encrypt(token, SECRET_KEY).toString();
    await AsyncStorage.setItem("userToken", encryptedToken);

    Alert.alert("Success", "Account created successfully 🎉");
    router.replace("/(tabs)/dashboard");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Sign Up</Text>

      <EmailInput value={email} onChangeText={setEmail} />

      <PasswordInput value={password} onChangeText={setPassword} placeholder="Password" />

      {password.length > 0 && <PasswordStrength password={password} />}

      <PasswordInput value={confirmPassword} onChangeText={setConfirmPassword} placeholder="Confirm Password" />

      <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
        <Text style={styles.signupText}>Create Account</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text style={styles.loginLink}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0d1117" },
  title: { fontSize: 26, fontWeight: "bold", color: "#61dafb", marginBottom: 30 },
  signupButton: { backgroundColor: "#61dafb", paddingVertical: 12, paddingHorizontal: 25, borderRadius: 8, marginTop: 20 },
  signupText: { color: "#0d1117", fontWeight: "bold", fontSize: 16 },
  loginLink: { color: "#61dafb", marginTop: 20, textDecorationLine: "underline", fontSize: 14 },
});












