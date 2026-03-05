import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function IdentityScreen() {
  const [identityName, setIdentityName] = useState("");
  const [identityNumber, setIdentityNumber] = useState("");
  const [identityType, setIdentityType] = useState("");
  const [identities, setIdentities] = useState([]);

  const addIdentity = () => {
    if (!identityName || !identityNumber || !identityType) {
      alert("All fields are required");
      return;
    }

    const newIdentity = {
      id: Date.now().toString(),
      name: identityName,
      number: identityNumber,
      type: identityType,
    };

    setIdentities([...identities, newIdentity]);
    setIdentityName("");
    setIdentityNumber("");
    setIdentityType("");
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Ionicons name="card-outline" size={24} color="#2f80ed" />
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardText}>Type: {item.type}</Text>
      <Text style={styles.cardText}>Number: {item.number}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Identity Vault</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Identity Name"
          style={styles.input}
          value={identityName}
          onChangeText={setIdentityName}
        />

        <TextInput
          placeholder="Identity Type (Aadhar, PAN...)"
          style={styles.input}
          value={identityType}
          onChangeText={setIdentityType}
        />

        <TextInput
          placeholder="Identity Number"
          style={styles.input}
          value={identityNumber}
          onChangeText={setIdentityNumber}
        />

        <TouchableOpacity style={styles.button} onPress={addIdentity}>
          <Text style={styles.buttonText}>Add Identity</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={identities}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f7fb",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  inputContainer: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    elevation: 5,
  },
  input: {
    backgroundColor: "#f0f4f8",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#2f80ed",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
  },
  cardText: {
    color: "#555",
    marginTop: 3,
  },
});