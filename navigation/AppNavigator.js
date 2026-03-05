import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Auth Screens
import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";

// Main Screens
import DashboardScreen from "../screens/main/DashboardScreen";
import IdentityScreen from "../screens/main/IdentityScreen";
import VaultScreen from "../screens/main/VaultScreen";
import ShareScreen from "../screens/main/ShareScreen";
import AuditScreen from "../screens/main/AuditScreen";
import ProfileScreen from "../screens/main/ProfileScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#2f80ed",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          height: 60,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Dashboard") iconName = "home-outline";
          else if (route.name === "Identity") iconName = "card-outline";
          else if (route.name === "Vault") iconName = "folder-outline";
          else if (route.name === "Share") iconName = "share-social-outline";
          else if (route.name === "Audit") iconName = "time-outline";
          else if (route.name === "Profile") iconName = "person-outline";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Identity" component={IdentityScreen} />
      <Tab.Screen name="Vault" component={VaultScreen} />
      <Tab.Screen name="Share" component={ShareScreen} />
      <Tab.Screen name="Audit" component={AuditScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
    </Stack.Navigator>
  );
}