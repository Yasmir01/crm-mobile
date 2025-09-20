// app/(tabs)/_layout.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Tabs } from "expo-router";
import React, { useEffect, useState } from "react";
// IMPORTANT: use the default import for Ionicons to avoid type errors
import Ionicons from "@expo/vector-icons/Ionicons";

type Role = "user" | "superadmin";

export default function TabsLayout() {
  const [role, setRole] = useState<Role>("user");

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem("userAccounts");
        const token = await AsyncStorage.getItem("userToken");

        if (stored && token) {
          const accounts = JSON.parse(stored);
          // TODO: match token to user when backend is wired up.
          const current = accounts?.find((a: any) => a?.role === "superadmin");
          setRole(current ? "superadmin" : "user");
        }
      } catch {
        setRole("user");
      }
    })();
  }, []);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#0d1117", borderTopColor: "#161b22" },
        tabBarActiveTintColor: "#61dafb",
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="tenants"
        options={{
          title: "Tenants",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="properties"
        options={{
          title: "Properties",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="business-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" color={color} size={size} />
          ),
        }}
      />

      {role === "superadmin" && (
        <Tabs.Screen
          name="activity-log"
          options={{
            title: "Logs",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="list-outline" color={color} size={size} />
            ),
          }}
        />
      )}
    </Tabs>
  );
}


