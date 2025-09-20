import AsyncStorage from "@react-native-async-storage/async-storage";
import CryptoJS from "crypto-js";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

// 🔐 secret key (same as login)
const SECRET_KEY = "crm-secret-key";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const stored = await AsyncStorage.getItem("userToken");

        if (!stored) {
          router.replace("/login");
          return;
        }

        // 🔓 decrypt token
        let decryptedToken = "";
        try {
          const bytes = CryptoJS.AES.decrypt(stored, SECRET_KEY);
          decryptedToken = bytes.toString(CryptoJS.enc.Utf8);
        } catch (error) {
          console.warn("Failed to decrypt token:", error);
        }

        if (decryptedToken) {
          // valid session
          setLoading(false);
        } else {
          // token invalid or corrupted
          await AsyncStorage.removeItem("userToken");
          router.replace("/login");
        }
      } catch (error) {
        console.error("AuthGuard error:", error);
        router.replace("/login");
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#0d1117",
        }}
      >
        <ActivityIndicator size="large" color="#61dafb" />
      </View>
    );
  }

  return <>{children}</>;
}

