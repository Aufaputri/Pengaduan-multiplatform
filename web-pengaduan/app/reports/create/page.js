"use client"

import { useState } from "react"

import dynamic from "next/dynamic"

import api from "../../../services/api"

import Sidebar from "../../components/Sidebar"

import { ArrowLeft } from "lucide-react"

import { useRouter } from "next/navigation"

import { toast } from "react-hot-toast"

const LocationPicker = dynamic(
  () => import("../../components/LocationPicker"),
  {
    ssr: false
  }
)

export default function CreateReportPage() {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [description, setDescription] =
    useState("")

  const [categoryId, setCategoryId] =
    useState("")

  const [priority, setPriority] =
    useState("medium")

  const [image, setImage] = useState(null)

  const [position, setPosition] =
    useState(null)

  const [searchLocation, setSearchLocation] =
    useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!position) {
      toast.error(
        "Pilih lokasi terlebih dahulu"
      )

      return
    }

    try {
      const token =
        localStorage.getItem("token")

      const formData = new FormData()

      formData.append("title", title)

      formData.append(
        "description",
        description
      )

      formData.append(
        "category_id",
        categoryId
      )

      formData.append(
        "priority",
        priority
      )

      formData.append(
        "latitude",
        position[0]
      )

      formData.append(
        "longitude",
        position[1]
      )

      formData.append("image", image)

      await api.post(
        "/reports",
        formData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
            "Content-Type":
              "multipart/form-data"
          }
        }
      )

      toast.success("Report created")

      setTitle("")
      setDescription("")
      setCategoryId("")
      setPriority("medium")
      setImage(null)
      setPosition(null)

      router.push("/dashboard")

    } catch (err) {
      console.log(err)

      toast.error("Failed to create report")
    }
  }

  const handleSearchLocation =
    async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${searchLocation}, Depok`
        )

        const data =
          await res.json()

        if (data.length > 0) {
          const lat =
            parseFloat(data[0].lat)

          const lon =
            parseFloat(data[0].lon)

          setPosition([lat, lon])
        } else {
          alert("Lokasi tidak ditemukan")
        }
      } catch (err) {
        console.log(err)
      }
    }

  return (
  <div className="bg-[#F5F7FA] min-h-screen flex">

  <Sidebar />

  <div className="ml-[270px] w-full p-8">

    <div className="max-w-4xl mx-auto">

      <div className="mb-8">

        <p className="text-[#628395] font-medium">
          Sistem Pengaduan Masyarakat
        </p>

        <h1 className="text-4xl font-bold text-[#262A53] mt-2">
          Tambah Laporan
        </h1>

        <p className="text-[#628395] mt-3">
          Buat laporan pengaduan baru
          lengkap dengan gambar dan lokasi
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <div>
            <label className="block text-sm font-semibold text-[#262A53] mb-2">
              Judul Laporan
            </label>

            <input
              type="text"
              placeholder="Masukkan judul laporan"
              className="w-full h-14 px-4 rounded-2xl border border-gray-200 bg-[#F9FAFB] outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53]"
              onChange={(e) =>
                setTitle(
                  e.target.value
                )
              }
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#262A53] mb-2">
              Deskripsi
            </label>

            <textarea
              placeholder="Jelaskan detail pengaduan..."
              rows={5}
              className="w-full p-4 rounded-2xl border border-gray-200 bg-[#F9FAFB] outline-none focus:ring-2 focus:ring-[#262A53] resize-none text-[#262A53]"
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="block text-sm font-semibold text-[#262A53] mb-2">
                Kategori
              </label>

              <select
                className="w-full h-14 px-4 rounded-2xl border border-gray-200 bg-[#F9FAFB] outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53]"
                onChange={(e) =>
                  setCategoryId(
                    e.target.value
                  )
                }
              >
                <option>
                  Pilih kategori
                </option>

                <option value="1">
                  Jalan Rusak
                </option>

                <option value="2">
                  Sampah
                </option>

                <option value="3">
                  Banjir
                </option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#262A53] mb-2">
                Priority
              </label>

              <select
                className="w-full h-14 px-4 rounded-2xl border border-gray-200 bg-[#F9FAFB] outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53]"
                onChange={(e) =>
                  setPriority(
                    e.target.value
                  )
                }
              >
                <option value="low">
                  Low
                </option>

                <option value="medium">
                  Medium
                </option>

                <option value="high">
                  High
                </option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#262A53] mb-2">
              Upload Gambar
            </label>

            <input
              type="file"
              className="w-full p-4 rounded-2xl border border-dashed border-gray-300 bg-[#F9FAFB] cursor-pointer text-[#262A53]"
              onChange={(e) =>
                setImage(
                  e.target.files[0]
                )
              }
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#262A53] mb-2">
              Cari Lokasi
            </label>

            <div className="flex gap-3">

              <input
                type="text"
                placeholder="Contoh: Margonda Depok"
                className="w-full h-14 px-4 rounded-2xl border border-gray-200 bg-[#F9FAFB] outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53]"
                value={searchLocation}
                onChange={(e) =>
                  setSearchLocation(
                    e.target.value
                  )
                }
              />

              <button
                type="button"
                onClick={handleSearchLocation}
                className="px-6 rounded-2xl bg-[#262A53] text-white"
              >
                Cari
              </button>
            </div>
          </div>

          <div>

            <h2 className="text-lg font-bold text-[#262A53] mb-4">
              Pilih Lokasi
            </h2>

            <div className="rounded-3xl overflow-hidden border border-gray-200">

              <LocationPicker
                position={position}
                setPosition={setPosition}
              />
            </div>
          </div>

          {position && (
            <div className="bg-[#F9FAFB] border border-gray-200 rounded-2xl p-5">

              <h2 className="font-bold text-[#262A53] mb-3">
                Koordinat Lokasi
              </h2>

              <div className="space-y-2 text-[#628395]">

                <p>
                  Latitude:{" "}
                  <span className="font-medium text-[#262A53]">
                    {position[0]}
                  </span>
                </p>

                <p>
                  Longitude:{" "}
                  <span className="font-medium text-[#262A53]">
                    {position[1]}
                  </span>
                </p>
              </div>
            </div>
          )}

          <button
            className="w-full md:w-auto px-8 h-14 bg-[#262A53] hover:bg-[#1d2142] transition-all duration-300 text-white rounded-2xl font-semibold shadow-lg"
          >
            Submit Laporan
          </button>
        </form>
      </div>
    </div>
    </div>
  </div>
)
}