import { useEffect, useState, useCallback } from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from "react-native";

import { router } from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

import api from "@/src/services/api";

import { useFocusEffect } from "@react-navigation/native";

interface Report {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  image?: string;
}

export default function ReportsPage() {

  const [reports, setReports] =
    useState<Report[]>([]);

  const [loading, setLoading] =
    useState(true);

  useFocusEffect(
    useCallback(() => {
      fetchReports();
    }, [])
  );

  const fetchReports = async () => {
    try {

      const token =
        await AsyncStorage.getItem(
          "token"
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

      setReports(res.data);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }
  };

  const getStatusColor = (
    status: string
  ) => {

    if (
      status === "approved"
    ) {
      return "#22C55E";
    }

    if (
      status === "rejected"
    ) {
      return "#EF4444";
    }

    return "#F59E0B";
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent:
            "center",
          alignItems:
            "center",
        }}
      >
        <ActivityIndicator
          size="large"
        />
      </View>
    );
  }

 return (
  <View
    style={{
      flex: 1,
      backgroundColor: "#F4F7FE",
      paddingHorizontal: 20,
      paddingTop: 20,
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
        📋 Daftar Pengaduan
      </Text>

      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 30,
          fontWeight: "bold",
          marginTop: 5,
        }}
      >
        Reports
      </Text>

      <Text
        style={{
          color: "#D8E2F0",
          marginTop: 8,
        }}
      >
        Semua laporan yang telah dibuat
      </Text>
    </View>

    <FlatList
      data={reports}
      keyExtractor={(item) =>
        item.id.toString()
      }
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 30,
      }}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() =>
            router.push(
              `/report/${item.id}` as any
            )
          }
          activeOpacity={0.85}
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 24,
            padding: 18,
            marginBottom: 16,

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
          {/* TITLE */}

          <View
            style={{
              flexDirection: "row",
              justifyContent:
                "space-between",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                flex: 1,
                fontSize: 18,
                fontWeight: "700",
                color: "#111827",
              }}
            >
              {item.title}
            </Text>

            <Text
              style={{
                fontSize: 20,
                color: "#94A3B8",
              }}
            >
              →
            </Text>
          </View>

          {/* IMAGE */}

          {item.image && (
            <Image
              source={{
                uri: `http://10.34.97.136:5000/uploads/${item.image}`,
              }}
              style={{
                width: "100%",
                height: 180,
                borderRadius: 18,
                marginTop: 14,
              }}
            />
          )}

          {/* DESCRIPTION */}

          <Text
            numberOfLines={2}
            style={{
              color: "#64748B",
              marginTop: 12,
              lineHeight: 22,
            }}
          >
            {item.description}
          </Text>

          {/* FOOTER */}

          <View
            style={{
              marginTop: 15,
              flexDirection: "row",
              justifyContent:
                "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{
                backgroundColor:
                  `${getStatusColor(
                    item.status
                  )}20`,
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 999,
              }}
            >
              <Text
                style={{
                  color:
                    getStatusColor(
                      item.status
                    ),
                  fontWeight: "700",
                  textTransform:
                    "capitalize",
                }}
              >
                {item.status}
              </Text>
            </View>

            <Text
              style={{
                color: "#94A3B8",
                fontSize: 13,
              }}
            >
              Tap untuk detail
            </Text>
          </View>
        </TouchableOpacity>
      )}
    />
  </View>
);
}