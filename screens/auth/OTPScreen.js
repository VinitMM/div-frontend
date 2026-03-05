import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function OTPScreen({ navigation }) {
  const [otp, setOtp] = useState("");

  const verifyOTP = () => {
    if (otp === "1234") {
      // VERY IMPORTANT FIX
      navigation.replace("Main");
    } else {
      alert("Invalid OTP");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text>Enter OTP (Demo: 1234)</Text>

      <TextInput
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          marginVertical: 10,
          padding: 10,
        }}
      />

      <TouchableOpacity
        onPress={verifyOTP}
        style={{
          backgroundColor: "#27ae60",
          padding: 15,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "white" }}>Verify OTP</Text>
      </TouchableOpacity>
    </View>
  );
}