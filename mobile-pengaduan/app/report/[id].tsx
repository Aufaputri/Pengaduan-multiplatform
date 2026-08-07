import { useEffect, useState } from "react";

import {
View,
Text,
ScrollView,
ActivityIndicator,
Image,
TextInput,
TouchableOpacity,
Alert,
} from "react-native";

import {
useLocalSearchParams,
} from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

import api from "@/src/services/api";

interface Report {
id: number;
title: string;
description: string;
status: string;
priority: string;
username?: string;
created_at?: string;
image: string | null;
}

interface Comment {
id: number;
comment: string;
username: string;
created_at?: string;
}

export default function ReportDetail() {

const { id } =
useLocalSearchParams();

const [report, setReport] =
useState<Report | null>(
null
);

const [comments, setComments] =
useState<Comment[]>([]);

const [newComment, setNewComment] =
useState("");

const [loading, setLoading] =
useState(true);

useEffect(() => {
fetchDetail();
fetchComments();
}, []);

const fetchDetail =
async () => {

  try {

    const token =
      await AsyncStorage.getItem(
        "token"
      );

    const res =
      await api.get(
        `/reports/${id}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    setReport(
      res.data
    );

  } catch (err) {

    console.log(err);

  } finally {

    setLoading(false);

  }
};

const getStatusColor = (
  status: string
) => {
  if (status === "approved")
    return "#22C55E";

  if (status === "rejected")
    return "#EF4444";

  return "#F59E0B";
};

const fetchComments =
async () => {

  try {

    const token =
      await AsyncStorage.getItem(
        "token"
      );

    const res =
      await api.get(
        `/comments/${id}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    setComments(
      res.data
    );

  } catch (err) {

    console.log(err);

  }
};

const handleAddComment =
async () => {

  if (
    !newComment.trim()
  ) {
    return;
  }

  try {

    const token =
      await AsyncStorage.getItem(
        "token"
      );

    await api.post(
      "/comments",
      {
        report_id: id,
        comment: newComment,
      },
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );

    setNewComment("");

    fetchComments();

  } catch (err) {

    console.log(err);

    Alert.alert(
      "Error",
      "Gagal menambah komentar"
    );

  }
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
> <ActivityIndicator
       size="large"
     /> </View>
);
}

if (!report) {
return (
<View
style={{
flex: 1,
justifyContent:
"center",
alignItems:
"center",
}}
> <Text>
Report not found </Text> </View>
);
}

return (
  <ScrollView
    style={{
      flex: 1,
      backgroundColor: "#F4F7FE",
    }}
    contentContainerStyle={{
      paddingBottom: 30,
    }}
  >
    {/* IMAGE HEADER */}

    {report.image && (
      <Image
        source={{
          uri: `http://10.34.97.136:5000/uploads/${report.image}`,
        }}
        style={{
          width: "100%",
          height: 260,
        }}
      />
    )}

    <View
      style={{
        padding: 20,
        marginTop: report.image ? -25 : 0,
      }}
    >
      {/* TITLE CARD */}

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
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#111827",
          }}
        >
          {report.title}
        </Text>

        <View
          style={{
            flexDirection: "row",
            marginTop: 18,
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          {/* STATUS */}

          <View
            style={{
              backgroundColor:
                `${getStatusColor(
                  report.status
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
                    report.status
                  ),
                fontWeight: "700",
              }}
            >
              {report.status}
            </Text>
          </View>

          {/* PRIORITY */}

          <View
            style={{
              backgroundColor: "#EEF2FF",
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: 999,
            }}
          >
            <Text
              style={{
                color: "#4338CA",
                fontWeight: "700",
                textTransform:
                  "capitalize",
              }}
            >
              {report.priority}
            </Text>
          </View>
        </View>
      </View>

      {/* DESCRIPTION */}

      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 24,
          padding: 22,
          marginTop: 16,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowRadius: 10,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: "#111827",
            marginBottom: 12,
          }}
        >
          📄 Description
        </Text>

        <Text
          style={{
            color: "#475569",
            lineHeight: 24,
          }}
        >
          {report.description}
        </Text>
      </View>

      {/* REPORT INFO */}

      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 24,
          padding: 22,
          marginTop: 16,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowRadius: 10,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            marginBottom: 15,
            color: "#111827",
          }}
        >
           Informasi
        </Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent:
              "space-between",
          }}
        >
          <Text
            style={{
              color: "#64748B",
            }}
          >
            Status
          </Text>

          <Text
            style={{
              color:
                getStatusColor(
                  report.status
                ),
              fontWeight: "700",
            }}
          >
            {report.status}
          </Text>
        </View>

        <View
          style={{
            height: 1,
            backgroundColor: "#F1F5F9",
            marginVertical: 15,
          }}
        />

        <View
          style={{
            flexDirection: "row",
            justifyContent:
              "space-between",
          }}
        >
          <Text
            style={{
              color: "#64748B",
            }}
          >
            Priority
          </Text>

          <Text
            style={{
              color: "#111827",
              fontWeight: "700",
              textTransform:
                "capitalize",
            }}
          >
            {report.priority}
          </Text>
        </View>
      </View>

      {/* COMMENTS */}

      <View
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: 24,
          padding: 22,
          marginTop: 16,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowRadius: 10,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: "#111827",
            marginBottom: 18,
          }}
        >
          💬 Comments
        </Text>

        <TextInput
          placeholder="Tulis komentar..."
          value={newComment}
          onChangeText={setNewComment}
          style={{
            backgroundColor: "#F8FAFC",
            borderWidth: 1,
            borderColor: "#E5E7EB",
            borderRadius: 16,
            padding: 14,
            marginBottom: 12,
          }}
        />

        <TouchableOpacity
          onPress={handleAddComment}
          activeOpacity={0.85}
          style={{
            backgroundColor: "#262A53",
            paddingVertical: 15,
            borderRadius: 16,
            marginBottom: 25,
          }}
        >
          <Text
            style={{
              color: "white",
              textAlign: "center",
              fontWeight: "700",
            }}
          >
            Kirim Komentar
          </Text>
        </TouchableOpacity>

        {comments.map((item) => (
          <View
            key={item.id}
            style={{
              backgroundColor: "#F8FAFC",
              borderRadius: 18,
              padding: 15,
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                fontWeight: "700",
                color: "#111827",
                marginBottom: 6,
              }}
            >
              {item.username}
            </Text>

            <Text
              style={{
                color: "#475569",
                lineHeight: 22,
              }}
            >
              {item.comment}
            </Text>
          </View>
        ))}

        {comments.length === 0 && (
          <View
            style={{
              paddingVertical: 30,
              alignItems: "center",
            }}
          >

            <Text
              style={{
                color: "#94A3B8",
                marginTop: 10,
              }}
            >
              Belum ada komentar
            </Text>
          </View>
        )}
      </View>
    </View>
  </ScrollView>
);
}
