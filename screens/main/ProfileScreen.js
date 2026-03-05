import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Ionicons name="person-circle-outline" size={100} color="#2f80ed" />
        <Text style={styles.name}>Vinit M</Text>
        <Text style={styles.email}>vinit@email.com</Text>
      </View>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f0f4f8" },
  profileCard: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
  },
  name: { fontSize: 20, fontWeight: "bold", marginTop: 10 },
  email: { color: "#555", marginTop: 5 },
  logoutBtn: {
    backgroundColor: "#e74c3c",
    padding: 15,
    borderRadius: 12,
    marginTop: 30,
    alignItems: "center",
  },
  logoutText: { color: "#fff", fontWeight: "bold" },
});