import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Tabs } from "expo-router";
import React, { useEffect, useState } from "react";

/**
 * Map a tab route name to an Ionicons glyph.
 * Using `as const` + a cast at render time avoids
 * the “string | undefined not assignable to …” TS error.
 */
const ICONS = {
  dashboard: "home-outline",
  tenants: "people-outline",
  properties: "business-outline",
  settings: "settings-outline",
  "activity-log": "list-outline",
} as const;

type TabKey = keyof typeof ICONS;

export default function TabsLayout() {
  const [role, setRole] = useState<"user" | "superadmin" | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem("userAccounts");
        const token = await AsyncStorage.getItem("userToken");

        if (stored && token) {
          const accounts = JSON.parse(stored) as Array<{ role: string }>;
          const currentUser = accounts.find((a) => a.role === "superadmin");
          setRole(currentUser ? "superadmin" : "user");
        } else {
          setRole("user");
        }
      } catch {
        setRole("user");
      }
    })();
  }, []);

  return (
    <Tabs
      screenOptions={({ route }) => {
        const iconName =
          ICONS[(route.name as TabKey)] ?? ("ellipse-outline" as const);

        return {
          headerShown: false,
          tabBarStyle: { backgroundColor: "#0d1117", borderTopColor: "#161b22" },
          tabBarActiveTintColor: "#61dafb",
          tabBarInactiveTintColor: "gray",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              // Cast to the glyph union to silence TS complaining about `string | undefined`
              name={iconName as unknown as keyof typeof Ionicons.glyphMap}
              color={color}
              size={size}
            />
          ),
        };
      }}
    >
      <Tabs.Screen name="dashboard" options={{ title: "Dashboard" }} />
      <Tabs.Screen name="tenants" options={{ title: "Tenants" }} />
      <Tabs.Screen name="properties" options={{ title: "Properties" }} />
      <Tabs.Screen name="settings" options={{ title: "Settings" }} />

      {/* Only show the Activity Log tab for super admins */}
      <Tabs.Screen
        name="activity-log"
        options={{
          title: "Logs",
          // When href is null, expo-router hides the tab entirely
          href: role === "superadmin" ? undefined : null,
        }}
      />
    </Tabs>
  );
}




