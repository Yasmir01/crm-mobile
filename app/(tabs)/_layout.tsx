// app/(tabs)/layout.tsx
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import React from "react";

import Accounting from "./accounting";
import Dashboard from "./dashboard";
import Properties from "./properties";
import Settings from "./settings";
import Tenants from "./tenants";

const Tab = createBottomTabNavigator();

export default function TabsLayout() {
  return (
    // @ts-ignore – independent is valid at runtime but missing in types
    <NavigationContainer independent={true}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { backgroundColor: "#0d1117" },
          tabBarActiveTintColor: "#61dafb",
          tabBarInactiveTintColor: "gray",
          tabBarIcon: ({ color, size }) => {
            // Strongly type the icon name to satisfy Ionicons
            let iconName: keyof typeof Ionicons.glyphMap = "home";

            if (route.name === "Dashboard") iconName = "home";
            else if (route.name === "Properties") iconName = "business";
            else if (route.name === "Tenants") iconName = "people";
            else if (route.name === "Accounting") iconName = "cash";
            else if (route.name === "Settings") iconName = "settings";

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Dashboard" component={Dashboard} />
        <Tab.Screen name="Properties" component={Properties} />
        <Tab.Screen name="Tenants" component={Tenants} />
        <Tab.Screen name="Accounting" component={Accounting} />
        <Tab.Screen name="Settings" component={Settings} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}


