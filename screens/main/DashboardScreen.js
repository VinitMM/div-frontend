import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Dashboard</Text>

      <View style={styles.card}>
        <Ionicons name="document-text-outline" size={30} color="#2f80ed" />
        <Text style={styles.cardNumber}>12</Text>
        <Text style={styles.cardText}>Documents Stored</Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="card-outline" size={30} color="#27ae60" />
        <Text style={styles.cardNumber}>3</Text>
        <Text style={styles.cardText}>Identities Saved</Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="time-outline" size={30} color="#e67e22" />
        <Text style={styles.cardText}>Last Login: Today</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f0f4f8",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: "center",
    elevation: 5,
  },
  cardNumber: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 10,
  },
  cardText: {
    marginTop: 5,
    fontSize: 14,
    color: "#555",
  },
});