"use client"

import { useEffect, useState } from "react"

import {
  Search,
  Filter,
  ArrowUpDown,
  FileText,
  Clock3,
  CheckCircle2,
  XCircle
} from "lucide-react"

import {
  Users,
  ShieldCheck,
  Trash2,
  Check,
  X,
  Pencil
} from "lucide-react"

import api from "../../services/api"

import ReportCard from "../components/ReportCard"
import ReportChart from "../components/ReportChart"
import Sidebar from "../components/Sidebar"

export default function DashboardPage() {
  const [selectedId, setSelectedId] =
  useState(null)

  const [showModal, setShowModal] = useState(false)

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "user"
  })

  const [users, setUsers] =
  useState([]) 

  const [reports, setReports] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  const [search, setSearch] =
    useState("")

  const [
    priorityFilter,
    setPriorityFilter
  ] = useState("all")

  const [sortBy, setSortBy] =
    useState("newest")

  const [
    statusFilter,
    setStatusFilter
  ] = useState("all")

  useEffect(() => {
    fetchReports()
    fetchUsers()
  }, [])

  const fetchReports = async () => {
    try {
      const res =
        await api.get("/reports")

      setReports(res.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const filteredReports = reports
    .filter((report) => {
      const matchSearch =
        report.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

      const matchStatus =
        statusFilter === "all"
          ? true
          : report.status ===
            statusFilter

      const matchPriority =
        priorityFilter === "all"
          ? true
          : report.priority ===
            priorityFilter

      return (
        matchSearch &&
        matchStatus &&
        matchPriority
      )
    })

    .sort((a, b) => {
      if (sortBy === "newest") {
        return b.id - a.id
      }

      return a.id - b.id
    })

  const fetchUsers = async () => {
  try {

    const token =
      localStorage.getItem(
        "token"
      )

    const res =
      await api.get("/users", {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      })

    setUsers(res.data)

    } catch (err) {
        console.log(err)
    }
    }

    const openEditModal = (user) => {
      setSelectedId(user.id)

      setFormData({
        username: user.username,
        email: user.email,
        role: user.role
      })

      setShowModal(true)
    }

    const updateUser = async () => {
      try {
        const token =
          localStorage.getItem("token")

        await api.put(
          `/users/${selectedId}`,
          {
            username: formData.username,
            email: formData.email,
            role: formData.role
          },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        setShowModal(false)

        fetchUsers()
      } catch (err) {
        console.log(err)
      }
    }

    const deleteUser = async (id) => {
      if (
        !confirm(
          "Yakin ingin menghapus user ini?"
        )
      )
        return

      try {
        const token =
          localStorage.getItem("token")

        await api.delete(
          `http://localhost:5000/api/users/${id}`,
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        )

        fetchUsers()
      } catch (err) {
        console.log(err)
      }
    }

  return (
    <div className="bg-[#F5F7FA] min-h-screen flex">

      <Sidebar />

      <div className="ml-[270px] w-full px-8 py-8">

        {/* HEADER */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">

          <div>
            <p className="text-[#628395] font-medium">
              Sistem Pengaduan Masyarakat
            </p>

            <h1 className="text-4xl font-bold text-[#262A53] mt-2">
              Dashboard Laporan
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">

            {/* SEARCH */}

            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#628395]"
              />

              <input
                type="text"
                placeholder="Cari laporan..."
                className="bg-white border border-gray-200 pl-11 pr-4 h-12 rounded-2xl outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53] w-[260px] shadow-sm"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
              />
            </div>

            {/* STATUS */}

            <div className="relative">
              <Filter
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#628395]"
              />

              <select
                className="bg-white border border-gray-200 pl-11 pr-4 h-12 rounded-2xl outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53] shadow-sm appearance-none"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(
                    e.target.value
                  )
                }
              >
                <option value="all">
                  Semua Status
                </option>

                <option value="pending">
                  Pending
                </option>

                <option value="approved">
                  Approved
                </option>

                <option value="rejected">
                  Rejected
                </option>

                <option value="completed">
                  Completed
                </option>
              </select>
            </div>

            {/* PRIORITY */}

            <select
              className="bg-white border border-gray-200 px-4 h-12 rounded-2xl outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53] shadow-sm"
              value={priorityFilter}
              onChange={(e) =>
                setPriorityFilter(
                  e.target.value
                )
              }
            >
              <option value="all">
                Semua Priority
              </option>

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

            {/* SORT */}

            <div className="relative">
              <ArrowUpDown
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#628395]"
              />

              <select
                className="bg-white border border-gray-200 pl-11 pr-4 h-12 rounded-2xl outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53] shadow-sm appearance-none"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value
                  )
                }
              >
                <option value="newest">
                  Terbaru
                </option>

                <option value="oldest">
                  Terlama
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

            <div className="w-14 h-14 rounded-2xl bg-[#EEF2FF] flex items-center justify-center mb-5">
              <FileText className="text-[#262A53]" />
            </div>

            <p className="text-[#628395]">
              Total Reports
            </p>

            <h1 className="text-4xl font-bold text-[#262A53] mt-2">
              {reports.length}
            </h1>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

            <div className="w-14 h-14 rounded-2xl bg-[#FFF7E8] flex items-center justify-center mb-5">
              <Clock3 className="text-yellow-500" />
            </div>

            <p className="text-[#628395]">
              Pending
            </p>

            <h1 className="text-4xl font-bold text-[#262A53] mt-2">
              {
                reports.filter(
                  (r) =>
                    r.status ===
                    "pending"
                ).length
              }
            </h1>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

            <div className="w-14 h-14 rounded-2xl bg-[#ECFDF3] flex items-center justify-center mb-5">
              <CheckCircle2 className="text-green-500" />
            </div>

            <p className="text-[#628395]">
              Approved
            </p>

            <h1 className="text-4xl font-bold text-[#262A53] mt-2">
              {
                reports.filter(
                  (r) =>
                    r.status ===
                    "approved"
                ).length
              }
            </h1>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

            <div className="w-14 h-14 rounded-2xl bg-[#FEF2F2] flex items-center justify-center mb-5">
              <XCircle className="text-red-500" />
            </div>

            <p className="text-[#628395]">
              Rejected
            </p>

            <h1 className="text-4xl font-bold text-[#262A53] mt-2">
              {
                reports.filter(
                  (r) =>
                    r.status ===
                    "rejected"
                ).length
              }
            </h1>
          </div>
        </div>

        {/* SUPER ADMIN STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

            <div className="w-14 h-14 rounded-2xl bg-[#EEF2FF] flex items-center justify-center mb-5">
            <Users className="text-[#262A53]" />
            </div>

            <p className="text-[#628395]">
            Total Users
            </p>

            <h1 className="text-4xl font-bold text-[#262A53] mt-2">
            {users.length}
            </h1>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

            <div className="w-14 h-14 rounded-2xl bg-[#F3E8FF] flex items-center justify-center mb-5">
            <ShieldCheck className="text-purple-600" />
            </div>

            <p className="text-[#628395]">
            Total Admin
            </p>

            <h1 className="text-4xl font-bold text-[#262A53] mt-2">
            {
                users.filter(
                (u) =>
                    u.role ===
                    "admin" ||
                    u.role ===
                    "super_admin"
                ).length
            }
            </h1>
        </div>
        </div>

        {/* CHART */}

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-10">

          <h1 className="text-2xl font-bold text-[#262A53] mb-6">
            Statistik Laporan
          </h1>

          <ReportChart reports={reports} />
        </div>

        {/* USER MANAGEMENT */}

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-10">

        <div className="flex items-center justify-between mb-6">

            <div>

            <h1 className="text-2xl font-bold text-[#262A53]">
                User Management
            </h1>

            <p className="text-[#628395] mt-1">
                Kelola semua pengguna
            </p>
            </div>
        </div>

        <div className="overflow-x-auto">

            <table className="w-full">

            <thead>

                <tr className="border-b border-gray-100">

                <th className="text-left py-4 text-[#628395]">
                    Username
                </th>

                <th className="text-left py-4 text-[#628395]">
                    Email
                </th>

                <th className="text-left py-4 text-[#628395]">
                    Role
                </th>

                <th className="text-left py-4 text-[#628395]">
                    Action
                </th>
                </tr>
            </thead>

            <tbody>

                {users.map((user) => (

                <tr
                    key={user.id}
                    className="border-b border-gray-50"
                >

                    <td className="py-5 font-semibold text-[#262A53]">
                    {user.username}
                    </td>

                    <td className="py-5 text-[#628395]">
                    {user.email}
                    </td>

                    <td className="py-5">

                    <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold

                        ${
                        user.role ===
                        "super_admin"

                            ? "bg-purple-100 text-purple-700"

                            : user.role ===
                            "admin"

                            ? "bg-blue-100 text-blue-700"

                            : "bg-gray-100 text-gray-700"
                        }`}
                    >
                        {user.role}
                    </span>

                    </td>

                    <td className="py-5">

                    <div className="flex gap-3">

                        <button
                          onClick={() => openEditModal(user)}
                          className="w-10 h-10 rounded-xl bg-green-100 text-green-600 flex items-center justify-center hover:scale-105 transition-all"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => deleteUser(user.id)}
                          className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center hover:scale-105 transition-all"
                        >
                          <Trash2 size={18} />
                        </button>

                    </div>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
        </div>

        {/* REPORTS */}

        {loading ? (
          <div className="text-center py-20 text-[#628395] text-lg">
            Loading reports...
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredReports.map(
              (report) => (
                <ReportCard
                  key={report.id}
                  report={report}
                />
              )
            )}
          </div>
        )}

        {!loading &&
          filteredReports.length ===
            0 && (
            <div className="text-center py-20">

              <h1 className="text-2xl font-bold text-[#262A53]">
                Tidak ada laporan
              </h1>

              <p className="text-[#628395] mt-2">
                Coba ubah filter atau kata pencarian
              </p>
            </div>
          )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl w-[450px]">
            <h2 className="text-xl font-bold mb-4">
              Edit User
            </h2>

            <input
              type="text"
              value={formData.username}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  username: e.target.value
                })
              }
              className="w-full border p-2 rounded mb-3"
            />

            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value
                })
              }
              className="w-full border p-2 rounded mb-3"
            />

            <select
              value={formData.role}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  role: e.target.value
                })
              }
              className="w-full border p-2 rounded mb-4"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>

            <div className="flex gap-3">
              <button
                onClick={updateUser}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Save
              </button>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}