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

import api from "../../services/api"

import ReportCard from "../components/ReportCard"
import ReportChart from "../components/ReportChart"
import Sidebar from "../components/Sidebar"

export default function DashboardPage() {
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

        {/* CHART */}

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-10">

          <h1 className="text-2xl font-bold text-[#262A53] mb-6">
            Statistik Laporan
          </h1>

          <ReportChart reports={reports} />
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
    </div>
  )
}