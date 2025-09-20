import AsyncStorage from "@react-native-async-storage/async-storage";
import CryptoJS from "crypto-js";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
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

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [timer, setTimer] = useState(0);
  const router = useRouter();

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  useEffect(() => {
    const loadResetData = async () => {
      const stored = await AsyncStorage.getItem("resetData");
      if (stored) {
        try {
          const bytes = CryptoJS.AES.decrypt(stored, SECRET_KEY);
          const decrypted = bytes.toString(CryptoJS.enc.Utf8);
          if (decrypted) {
            const parsed = JSON.parse(decrypted);
            const now = Date.now();
            if (parsed.expiry > now) {
              setStep(2);
              setTimer(Math.floor((parsed.expiry - now) / 1000));
            } else {
              await AsyncStorage.removeItem("resetData");
            }
          }
        } catch {}
      }
    };
    loadResetData();
  }, []);

  const saveResetData = async () => {
    const expiry = Date.now() + 300000;
    const resetData = { code: "123456", expiry };
    const encrypted = CryptoJS.AES.encrypt(
      JSON.stringify(resetData),
      SECRET_KEY
    ).toString();
    await AsyncStorage.setItem("resetData", encrypted);
    setTimer(300);
    setStep(2);
  };

  const handleSendCode = async () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email.");
      return;
    }
    if (!isValidEmail(email)) {
      Alert.alert("Error", "Please enter a valid email address.");
      return;
    }

    Alert.alert("Code Sent", "Check your email for the reset code.");
    await saveResetData();
  };

  const handleResetPassword = async () => {
    if (timer <= 0) {
      Alert.alert("Error", "Reset code expired.");
      return;
    }
    if (!code || !newPassword) {
      Alert.alert("Error", "Please enter the code and a new password.");
      return;
    }

    Alert.alert("Success", "Your password has been reset 🎉");
    await AsyncStorage.removeItem("resetData");
    router.replace("/login");
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <View style={styles.container}>
      {step === 1 ? (
        <>
          <Text style={styles.title}>🔒 Forgot Password</Text>
          <EmailInput value={email} onChangeText={setEmail} placeholder="Enter your email" />

          <TouchableOpacity style={styles.button} onPress={handleSendCode}>
            <Text style={styles.buttonText}>Send Reset Code</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.title}>🔑 Enter Reset Code</Text>

          <PasswordInput value={code} onChangeText={setCode} placeholder="Reset Code" />

          {timer > 0 ? (
            <Text style={styles.timerText}>Code expires in {formatTime(timer)}</Text>
          ) : (
            <Text style={[styles.timerText, { color: "#ef4444" }]}>Code expired.</Text>
          )}

          <PasswordInput
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="New Password"
          />

          {newPassword.length > 0 && <PasswordStrength password={newPassword} />}

          <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
            <Text style={styles.buttonText}>Reset Password</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity onPress={() => router.replace("/login")}>
        <Text style={styles.backText}>⬅ Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0d1117", paddingHorizontal: 20 },
  title: { fontSize: 26, fontWeight: "bold", color: "#61dafb", marginBottom: 15 },
  button: { backgroundColor: "#61dafb", paddingVertical: 12, borderRadius: 8, marginTop: 10, width: "100%", alignItems: "center" },
  buttonText: { color: "#0d1117", fontWeight: "bold", fontSize: 16 },
  backText: { color: "#61dafb", marginTop: 20, textDecorationLine: "underline", fontSize: 14 },
  timerText: { color: "#eab308", fontSize: 14, marginBottom: 10 },
});









