import { useEffect, useState } from "react";

import {
View,
Text,
ScrollView,
TouchableOpacity,
} from "react-native";

import {
FileText,
Clock3,
CheckCircle2,
XCircle,
} from "lucide-react-native";

import api from "@/src/services/api";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { router } from "expo-router";

interface Report {
id: number;
title: string;
status: string;
}

export default function Dashboard() {

const [reports, setReports] =
useState<Report[]>([]);

useEffect(() => {
fetchReports();
}, []);

const fetchReports = async () => {
  try {

    const token =
      await AsyncStorage.getItem(
        "token"
      );

    console.log(
      "TOKEN:",
      token
    );

    const res =
      await api.get(
        "/reports",
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    console.log(
      "REPORTS:",
      res.data
    );

    setReports(
      res.data
    );

  } catch (err) {

    console.log(err);

  }
};

const totalReports =
reports.length;

const pending =
reports.filter(
(r) =>
r.status === "pending"
).length;

const approved =
reports.filter(
(r) =>
r.status === "approved"
).length;

const rejected =
reports.filter(
(r) =>
r.status === "rejected"
).length;

return (
  <ScrollView
    style={{
      flex: 1,
      backgroundColor: "#F4F7FE",
    }}
    contentContainerStyle={{
      padding: 20,
      paddingBottom: 100,
    }}
  >
    {/* HEADER */}

    <View
      style={{
        backgroundColor: "#262A53",
        padding: 24,
        borderRadius: 28,
        marginBottom: 25,
      }}
    >
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 16,
          opacity: 0.8,
        }}
      >
        Selamat Datang 👋
      </Text>

      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 30,
          fontWeight: "bold",
          marginTop: 4,
        }}
      >
        Dashboard
      </Text>

      <Text
        style={{
          color: "#D8E2F0",
          marginTop: 8,
        }}
      >
        Sistem Pengaduan Masyarakat
      </Text>
    </View>

    {/* STATISTIC CARD */}

    <View
      style={{
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
      }}
    >
      {/* TOTAL */}

      <View
        style={{
          width: "48%",
          backgroundColor: "#FFFFFF",
          borderRadius: 24,
          padding: 18,
          marginBottom: 16,
          elevation: 5,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 10,
        }}
      >
        <View
          style={{
            backgroundColor: "#EEF2FF",
            width: 55,
            height: 55,
            borderRadius: 18,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <FileText
            color="#4F46E5"
            size={28}
          />
        </View>

        <Text
          style={{
            color: "#6B7280",
            marginTop: 15,
          }}
        >
          Total Reports
        </Text>

        <Text
          style={{
            fontSize: 30,
            fontWeight: "bold",
            color: "#111827",
          }}
        >
          {totalReports}
        </Text>
      </View>

      {/* PENDING */}

      <View
        style={{
          width: "48%",
          backgroundColor: "#FFF7ED",
          borderRadius: 24,
          padding: 18,
          marginBottom: 16,
        }}
      >
        <View
          style={{
            backgroundColor: "#FFEDD5",
            width: 55,
            height: 55,
            borderRadius: 18,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Clock3
            color="#F59E0B"
            size={28}
          />
        </View>

        <Text
          style={{
            color: "#6B7280",
            marginTop: 15,
          }}
        >
          Pending
        </Text>

        <Text
          style={{
            fontSize: 30,
            fontWeight: "bold",
            color: "#111827",
          }}
        >
          {pending}
        </Text>
      </View>

      {/* APPROVED */}

      <View
        style={{
          width: "48%",
          backgroundColor: "#F0FDF4",
          borderRadius: 24,
          padding: 18,
          marginBottom: 16,
        }}
      >
        <View
          style={{
            backgroundColor: "#DCFCE7",
            width: 55,
            height: 55,
            borderRadius: 18,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <CheckCircle2
            color="#22C55E"
            size={28}
          />
        </View>

        <Text
          style={{
            color: "#6B7280",
            marginTop: 15,
          }}
        >
          Approved
        </Text>

        <Text
          style={{
            fontSize: 30,
            fontWeight: "bold",
            color: "#111827",
          }}
        >
          {approved}
        </Text>
      </View>

      {/* REJECTED */}

      <View
        style={{
          width: "48%",
          backgroundColor: "#FEF2F2",
          borderRadius: 24,
          padding: 18,
          marginBottom: 16,
        }}
      >
        <View
          style={{
            backgroundColor: "#FEE2E2",
            width: 55,
            height: 55,
            borderRadius: 18,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <XCircle
            color="#EF4444"
            size={28}
          />
        </View>

        <Text
          style={{
            color: "#6B7280",
            marginTop: 15,
          }}
        >
          Rejected
        </Text>

        <Text
          style={{
            fontSize: 30,
            fontWeight: "bold",
            color: "#111827",
          }}
        >
          {rejected}
        </Text>
      </View>
    </View>

    {/* ACTION BUTTON */}

    <TouchableOpacity
      onPress={() =>
        router.push(
          "/create-report" as any
        )
      }
      activeOpacity={0.85}
      style={{
        backgroundColor: "#262A53",
        paddingVertical: 18,
        borderRadius: 18,
        marginTop: 15,
        shadowColor: "#262A53",
        shadowOpacity: 0.25,
        shadowRadius: 15,
        elevation: 10,
      }}
    >
      <Text
        style={{
          color: "white",
          textAlign: "center",
          fontWeight: "bold",
          fontSize: 16,
        }}
      >
        ➕ Buat Pengaduan Baru
      </Text>
    </TouchableOpacity>
  </ScrollView>
);
}
