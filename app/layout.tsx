import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { useColorScheme } from "react-native";

/**
 * Root layout for the app.
 * Wraps the navigation stack and sets global options.
 */
export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colorScheme === "dark" ? "#0d1117" : "#fff",
          },
        }}
      />
      {/* Expo status bar: auto adapts to theme */}
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
    </>
  );
}




