import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import { router } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

import api from "../src/services/api";

export default function LoginPage() {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post(
        "/auth/login",
        {
          email,
          password,
        }
      );

      console.log(
        "LOGIN RESPONSE:",
        res.data
      );

      await AsyncStorage.setItem(
        "token",
        res.data.token
      );

      await AsyncStorage.setItem(
        "user",
        JSON.stringify(
          res.data.user
        )
      );

      Alert.alert(
        "Success",
        "Login berhasil"
      );

      router.replace(
        "/(tabs)"
      );
    } catch (err) {
      console.log(err);

      Alert.alert(
        "Error",
        "Email atau password salah"
      );
    }
  };

  return (
  <View
    style={{
      flex: 1,
      backgroundColor: "#F4F7FE",
      justifyContent: "center",
      paddingHorizontal: 24,
    }}
  >
    <View
      style={{
        backgroundColor: "#FFFFFF",
        padding: 24,
        borderRadius: 24,
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 8,
        },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
      }}
    >
      <Text
        style={{
          fontSize: 34,
          fontWeight: "bold",
          color: "#262A53",
        }}
      >
        Welcome Back 👋
      </Text>

      <Text
        style={{
          color: "#666",
          marginTop: 6,
          marginBottom: 30,
          fontSize: 15,
        }}
      >
        Login untuk melanjutkan ke aplikasi
      </Text>

      <Text
        style={{
          marginBottom: 8,
          color: "#262A53",
          fontWeight: "600",
        }}
      >
        Email
      </Text>

      <TextInput
        placeholder="Masukkan email"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        style={{
          backgroundColor: "#F8F9FD",
          borderWidth: 1,
          borderColor: "#E5E7EB",
          padding: 14,
          marginBottom: 18,
          borderRadius: 14,
          fontSize: 15,
        }}
      />

      <Text
        style={{
          marginBottom: 8,
          color: "#262A53",
          fontWeight: "600",
        }}
      >
        Password
      </Text>

      <TextInput
        placeholder="Masukkan password"
        placeholderTextColor="#999"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{
          backgroundColor: "#F8F9FD",
          borderWidth: 1,
          borderColor: "#E5E7EB",
          padding: 14,
          marginBottom: 24,
          borderRadius: 14,
          fontSize: 15,
        }}
      />

      <TouchableOpacity
        onPress={handleLogin}
        activeOpacity={0.8}
        style={{
          backgroundColor: "#262A53",
          paddingVertical: 16,
          borderRadius: 14,
          shadowColor: "#262A53",
          shadowOffset: {
            width: 0,
            height: 8,
          },
          shadowOpacity: 0.25,
          shadowRadius: 12,
          elevation: 8,
        }}
      >
        <Text
          style={{
            color: "#FFF",
            textAlign: "center",
            fontWeight: "700",
            fontSize: 16,
          }}
        >
          Login
        </Text>
      </TouchableOpacity>
    </View>
  </View>
);
}