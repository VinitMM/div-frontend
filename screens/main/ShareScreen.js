import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";


export default function ShareScreen() {
  const [docId, setDocId] = useState("");
  const [email, setEmail] = useState("");

  const shareDoc = async () => {
    await api.post("/documents/share", { docId, email });
    alert("Shared Securely");
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Document ID" onChangeText={setDocId} style={{ borderWidth: 1 }} />
      <TextInput placeholder="Share with Email" onChangeText={setEmail} style={{ borderWidth: 1, marginTop: 10 }} />
      <Button title="Share Document" onPress={shareDoc} />
    </View>
  );
}