import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { router } from "expo-router";

import api from "@/src/services/api";

import * as ImagePicker from "expo-image-picker";

export default function CreateReport() {

  const [title, setTitle] =
    useState("");

  const [image, setImage] =
    useState<any>(null);

  const [
    description,
    setDescription
  ] = useState("");

  const [priority, setPriority] =
    useState("medium");

  const [categoryId, setCategoryId] =
    useState("1");

  const [location, setLocation] =
    useState("");

  const handleSubmit = async () => {
  try {

    const token =
      await AsyncStorage.getItem(
        "token"
      );

    const formData =
      new FormData();

    formData.append(
      "title",
      title
    );

    formData.append(
      "description",
      description
    );

    formData.append(
      "priority",
      priority
    );

    formData.append(
      "category_id",
      categoryId
    );

    formData.append(
      "location",
      location
    );

    if (image) {

    const response = await fetch(image.uri);
    const blob = await response.blob(); 

      formData.append(
        "image",
         blob,
         "image.png"
      );
    }

    const res =
      await api.post(
        "/reports",
        formData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

    Alert.alert(
      "Success",
      "Report berhasil dibuat"
    );

    router.back();

  } catch (err: any) {

    console.log(
      "ERROR:",
      err.response?.data
    );

    console.log(err);

    Alert.alert(
      "Error",
      "Gagal membuat report"
    );

  }
};

  const pickImage =
  async () => {

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes:
          ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

    if (!result.canceled) {

      setImage(
        result.assets[0]
      );

    }
  };

  return (
  <ScrollView
    style={{
      flex: 1,
      backgroundColor: "#F4F7FE",
    }}
    contentContainerStyle={{
      padding: 20,
      paddingBottom: 40,
    }}
  >
    {/* HEADER */}

    <View
      style={{
        backgroundColor: "#262A53",
        padding: 24,
        borderRadius: 28,
        marginBottom: 24,
      }}
    >
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 16,
          opacity: 0.8,
        }}
      >
         Buat Pengaduan
      </Text>

      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 28,
          fontWeight: "bold",
          marginTop: 5,
        }}
      >
        Create Report
      </Text>

      <Text
        style={{
          color: "#D8E2F0",
          marginTop: 8,
        }}
      >
        Laporkan masalah yang terjadi di lingkungan Anda
      </Text>
    </View>

    {/* FORM CARD */}

    <View
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: 20,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 5,
      }}
    >
      {/* TITLE */}

      <Text
        style={{
          color: "#262A53",
          fontWeight: "600",
          marginBottom: 8,
        }}
      >
        Judul Laporan
      </Text>

      <TextInput
        placeholder="Masukkan judul laporan"
        placeholderTextColor="#9CA3AF"
        value={title}
        onChangeText={setTitle}
        style={{
          backgroundColor: "#F8FAFC",
          padding: 15,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: "#E5E7EB",
          marginBottom: 18,
        }}
      />

      {/* DESCRIPTION */}

      <Text
        style={{
          color: "#262A53",
          fontWeight: "600",
          marginBottom: 8,
        }}
      >
        Deskripsi
      </Text>

      <TextInput
        placeholder="Jelaskan detail pengaduan..."
        placeholderTextColor="#9CA3AF"
        multiline
        value={description}
        onChangeText={setDescription}
        style={{
          backgroundColor: "#F8FAFC",
          padding: 15,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: "#E5E7EB",
          height: 150,
          textAlignVertical: "top",
          marginBottom: 18,
        }}
      />

      {/* PRIORITY */}

      <Text
  style={{
    color: "#262A53",
    fontWeight: "600",
    marginBottom: 8,
  }}
>
  Priority
</Text>

<View
  style={{
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  }}
>
  {["low", "medium", "high"].map(
    (item) => (
      <TouchableOpacity
        key={item}
        onPress={() =>
          setPriority(item)
        }
        style={{
          flex: 1,
          paddingVertical: 14,
          borderRadius: 14,
          alignItems: "center",
          backgroundColor:
            priority === item
              ? "#262A53"
              : "#F8FAFC",
          borderWidth: 1,
          borderColor:
            priority === item
              ? "#262A53"
              : "#E5E7EB",
        }}
      >
        <Text
          style={{
            fontWeight: "600",
            color:
              priority === item
                ? "#FFF"
                : "#475569",
            textTransform:
              "capitalize",
          }}
        >
          {item}
        </Text>
      </TouchableOpacity>
    )
  )}
</View>

    <Text
    style={{
        color: "#262A53",
        fontWeight: "600",
        marginBottom: 8,
    }}
    >
    Lokasi
    </Text>

    <TextInput
    placeholder="Contoh: Jl. Sudirman No. 10"
    value={location}
    onChangeText={setLocation}
    style={{
        backgroundColor: "#F8FAFC",
        padding: 15,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        marginBottom: 20,
    }}
    />

      {/* IMAGE PICKER */}

      <TouchableOpacity
        onPress={pickImage}
        activeOpacity={0.8}
        style={{
          borderWidth: 2,
          borderStyle: "dashed",
          borderColor: "#CBD5E1",
          borderRadius: 20,
          paddingVertical: 30,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 20,
          backgroundColor: "#F8FAFC",
        }}
      >
        <Text
          style={{
            fontSize: 18,
            marginBottom: 6,
          }}
        >
          📷
        </Text>

        <Text
          style={{
            color: "#475569",
            fontWeight: "600",
          }}
        >
          Pilih Gambar
        </Text>

        <Text
          style={{
            color: "#94A3B8",
            fontSize: 12,
            marginTop: 4,
          }}
        >
          JPG, PNG atau JPEG
        </Text>
      </TouchableOpacity>

      {/* IMAGE PREVIEW */}

      {image && (
        <Image
          source={{
            uri: image.uri,
          }}
          style={{
            width: "100%",
            height: 220,
            borderRadius: 20,
            marginBottom: 20,
          }}
        />
      )}

      {/* SUBMIT BUTTON */}

      <TouchableOpacity
        onPress={handleSubmit}
        activeOpacity={0.85}
        style={{
          backgroundColor: "#262A53",
          paddingVertical: 18,
          borderRadius: 18,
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
          Submit Report
        </Text>
      </TouchableOpacity>
    </View>
  </ScrollView>
);
}