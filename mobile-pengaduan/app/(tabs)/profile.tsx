import { useEffect, useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { router } from "expo-router";

import api from "@/src/services/api";

interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

export default function ProfilePage() {

  const [user, setUser] =
    useState<User | null>(
      null
    );

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile =
    async () => {

      try {

        const token =
          await AsyncStorage.getItem(
            "token"
          );

        const res =
          await api.get(
            "/auth/me",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        setUser(
          res.data
        );

      } catch (err) {

        console.log(err);

      }
    };

  const handleLogout =
    async () => {

      await AsyncStorage.removeItem(
        "token"
      );

      await AsyncStorage.removeItem(
        "user"
      );

      router.replace(
        "/login"
      );
    };

  return (
  <View
    style={{
      flex: 1,
      backgroundColor: "#F4F7FE",
      padding: 20,
    }}
  >
    {/* HEADER */}

    <View
      style={{
        backgroundColor: "#262A53",
        padding: 24,
        borderRadius: 28,
        marginBottom: 20,
      }}
    >
      <Text
        style={{
          color: "#FFFFFF",
          opacity: 0.8,
          fontSize: 15,
        }}
      >
        👤 Akun Saya
      </Text>

      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 30,
          fontWeight: "bold",
          marginTop: 5,
        }}
      >
        Profile
      </Text>

      <Text
        style={{
          color: "#D8E2F0",
          marginTop: 8,
        }}
      >
        Informasi akun pengguna
      </Text>
    </View>

    {/* PROFILE CARD */}

    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 28,
        padding: 24,

        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 5,
        },
        shadowOpacity: 0.08,
        shadowRadius: 12,

        elevation: 5,
      }}
    >
      {/* AVATAR */}

      <View
        style={{
          alignItems: "center",
          marginBottom: 25,
        }}
      >
        <View
          style={{
            width: 90,
            height: 90,
            borderRadius: 45,
            backgroundColor: "#EEF2FF",

            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 38,
              fontWeight: "bold",
              color: "#4338CA",
            }}
          >
            {user?.username?.charAt(0)?.toUpperCase()}
          </Text>
        </View>

        <Text
          style={{
            marginTop: 15,
            fontSize: 22,
            fontWeight: "700",
            color: "#111827",
          }}
        >
          {user?.username}
        </Text>

        <Text
          style={{
            color: "#64748B",
            marginTop: 4,
          }}
        >
          {user?.email}
        </Text>
      </View>

      {/* USERNAME */}

      <View>
        <Text
          style={{
            color: "#94A3B8",
            marginBottom: 8,
          }}
        >
          Username
        </Text>

        <View
          style={{
            backgroundColor: "#F8FAFC",
            borderRadius: 16,
            padding: 15,
          }}
        >
          <Text
            style={{
              fontWeight: "600",
              color: "#111827",
            }}
          >
            {user?.username}
          </Text>
        </View>
      </View>

      {/* EMAIL */}

      <View
        style={{
          marginTop: 15,
        }}
      >
        <Text
          style={{
            color: "#94A3B8",
            marginBottom: 8,
          }}
        >
          Email
        </Text>

        <View
          style={{
            backgroundColor: "#F8FAFC",
            borderRadius: 16,
            padding: 15,
          }}
        >
          <Text
            style={{
              fontWeight: "600",
              color: "#111827",
            }}
          >
            {user?.email}
          </Text>
        </View>
      </View>

      {/* ROLE */}

      <View
        style={{
          marginTop: 15,
        }}
      >
        <Text
          style={{
            color: "#94A3B8",
            marginBottom: 8,
          }}
        >
          Role
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: "#DCFCE7",
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: 999,
            }}
          >
            <Text
              style={{
                color: "#15803D",
                fontWeight: "700",
                textTransform: "capitalize",
              }}
            >
              {user?.role}
            </Text>
          </View>
        </View>
      </View>
    </View>

    {/* LOGOUT BUTTON */}

    <TouchableOpacity
      onPress={handleLogout}
      activeOpacity={0.85}
      style={{
        marginTop: 20,
        backgroundColor: "#EF4444",
        paddingVertical: 18,
        borderRadius: 18,

        shadowColor: "#EF4444",
        shadowOpacity: 0.25,
        shadowRadius: 15,

        elevation: 8,
      }}
    >
      <Text
        style={{
          color: "white",
          textAlign: "center",
          fontWeight: "700",
          fontSize: 16,
        }}
      >
         Logout
      </Text>
    </TouchableOpacity>
  </View>
);
}