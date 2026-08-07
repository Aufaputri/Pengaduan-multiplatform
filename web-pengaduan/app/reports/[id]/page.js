"use client"

import { useEffect, useState } from "react"

import { useParams } from "next/navigation"

import {
  MapPin,
  CalendarDays,
  CircleAlert,
  MessageSquare,
  Send
} from "lucide-react"

import Sidebar from "../../components/Sidebar"

import api from "../../../services/api"

export default function ReportDetailPage() {
  const params = useParams()

  const [report, setReport] =
    useState(null)

  const [comments, setComments] =
    useState([])

  const [comment, setComment] =
    useState("")

  const [loading, setLoading] =
    useState(true)

  useEffect(() => {
    fetchReport()
    fetchComments()
  }, [])

  const fetchReport = async () => {
    try {
      const res = await api.get(
        `/reports/${params.id}`
      )

      setReport(res.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchComments = async () => {
    try {
      const res = await api.get(
        `/comments/${params.id}`
      )

      setComments(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  const handleComment =
    async (e) => {
      e.preventDefault()

      try {
        await api.post("/comments", {
          report_id: params.id,
          comment
        })

        setComment("")

        fetchComments()
      } catch (err) {
        console.log(err)
      }
    }

  const getStatusColor = (
    status
  ) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700"

      case "rejected":
        return "bg-red-100 text-red-700"

      case "pending":
        return "bg-yellow-100 text-yellow-700"

      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center">
        <h1 className="text-[#628395] text-xl">
          Loading...
        </h1>
      </div>
    )
  }

  return (
    <div className="bg-[#F5F7FA] min-h-screen flex">

      <Sidebar />

      <div className="ml-[270px] w-full p-8">

      {report && (
        <div className="max-w-6xl mx-auto px-5 py-8">

          {/* IMAGE */}

          <div className="relative rounded-3xl overflow-hidden shadow-sm border border-gray-100">

            <img
              src={`http://localhost:5000/uploads/${report.image}`}
              className="w-full h-[400px] object-cover"
            />

            <div className="absolute top-5 left-5">

              <span
                className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                  report.status
                )}`}
              >
                {report.status}
              </span>
            </div>
          </div>

          {/* CONTENT */}

          <div className="grid lg:grid-cols-3 gap-8 mt-8">

            {/* LEFT */}

            <div className="lg:col-span-2 space-y-6">

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">

                <h1 className="text-4xl font-bold text-[#262A53] leading-tight">
                  {report.title}
                </h1>

                <div className="flex flex-wrap gap-5 mt-5 text-[#628395]">

                  <div className="flex items-center gap-2">
                    <CalendarDays size={18} />

                    <p>
                      {new Date(
                        report.created_at
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <CircleAlert size={18} />

                    <p>
                      Priority:
                      {" "}
                      {report.priority}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin size={18} />

                    <p>
                      Lokasi Pengaduan
                    </p>
                  </div>
                </div>

                <div className="mt-8">

                  <h2 className="text-2xl font-bold text-[#262A53] mb-4">
                    Deskripsi
                  </h2>

                  <p className="text-[#628395] leading-8 text-lg">
                    {report.description}
                  </p>
                </div>
              </div>

              {/* COMMENTS */}

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">

                <div className="flex items-center gap-3 mb-8">

                  <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] flex items-center justify-center">
                    <MessageSquare className="text-[#262A53]" />
                  </div>

                  <div>
                    <h1 className="text-2xl font-bold text-[#262A53]">
                      Komentar
                    </h1>

                    <p className="text-[#628395]">
                      Diskusi laporan masyarakat
                    </p>
                  </div>
                </div>

                {/* FORM */}

                <form
                  onSubmit={
                    handleComment
                  }
                  className="flex gap-3 mb-8"
                >

                  <input
                    type="text"
                    placeholder="Tulis komentar..."
                    className="flex-1 h-14 px-5 rounded-2xl border border-gray-200 bg-[#F9FAFB] outline-none focus:ring-2 focus:ring-[#262A53] text-[#262453]"
                    value={comment}
                    onChange={(e) =>
                      setComment(
                        e.target.value
                      )
                    }
                  />

                  <button
                    className="w-14 h-14 rounded-2xl bg-[#262A53] text-white flex items-center justify-center hover:bg-[#1d2142] transition-all"
                  >
                    <Send size={18} />
                  </button>
                </form>

                {/* COMMENT LIST */}

                <div className="space-y-5">

                  {comments.length ===
                  0 ? (
                    <div className="text-center py-10">

                      <p className="text-[#628395]">
                        Belum ada komentar
                      </p>
                    </div>
                  ) : (
                    comments.map(
                      (item) => (
                        <div
                          key={item.id}
                          className="border border-gray-100 rounded-2xl p-5 bg-[#FAFBFC]"
                        >

                          <div className="flex items-center justify-between mb-3">

                            <h1 className="font-bold text-[#262A53]">
                              {
                                item.username
                              }
                            </h1>

                            <p className="text-sm text-[#628395]">
                              {new Date(
                                item.created_at
                              ).toLocaleDateString()}
                            </p>
                          </div>

                          <p className="text-[#628395] leading-7">
                            {
                              item.comment
                            }
                          </p>
                        </div>
                      )
                    )
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT */}

            <div className="space-y-6">

              {/* INFO */}

              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

                <h1 className="text-2xl font-bold text-[#262A53] mb-6">
                  Informasi
                </h1>

                <div className="space-y-5">

                  <div>
                    <p className="text-[#628395] text-sm">
                      Status
                    </p>

                    <div className="mt-2">

                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                          report.status
                        )}`}
                      >
                        {report.status}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-[#628395] text-sm">
                      Priority
                    </p>

                    <h2 className="font-semibold text-[#262A53] mt-2 capitalize">
                      {
                        report.priority
                      }
                    </h2>
                  </div>

                  <div>
                    <p className="text-[#628395] text-sm">
                      Pelapor
                    </p>

                    <h2 className="font-semibold text-[#262A53] mt-2">
                      {
                        report.username
                      }
                    </h2>
                  </div>
                </div>
              </div>

              {/* LOCATION */}

              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

                <h1 className="text-2xl font-bold text-[#262A53] mb-5">
                  Lokasi
                </h1>

                <div className="rounded-2xl overflow-hidden">

                  <iframe
                    width="100%"
                    height="250"
                    loading="lazy"
                    allowFullScreen
                    src={`https://maps.google.com/maps?q=${report.latitude},${report.longitude}&z=15&output=embed`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  )
}