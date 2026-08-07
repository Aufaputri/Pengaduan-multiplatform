"use client"

import { useEffect, useState } from "react"

import {
  Search,
  Filter,
  ArrowUpDown,
  FileText,
  Clock3,
  CheckCircle2,
  XCircle,
  Check,
  Trash2
} from "lucide-react"

import toast from "react-hot-toast"

import api from "../../services/api"

import Sidebar from "../components/Sidebar"
import ReportChart from "../components/ReportChart"

export default function AdminPage() {

  const [selectedReport, setSelectedReport] =
  useState(null)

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

  const updateStatus = async (
    id,
    status
  ) => {
    try {
      const token =
        localStorage.getItem(
          "token"
        )

      await api.put(
        `/reports/status/${id}`,
        { status },
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

      fetchReports()

      setSelectedReport(
        (prev) => ({
          ...prev,
          status
        })
      )
    } catch (err) {
      console.log(err)
    }

    fetchReports()

    const updated =
      reports.find(
        r => r.id === selectedReport.id
      )

    setSelectedReport(updated)
  }

  // APPROVE REPORT

  const approveReport =
    async (id) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          )

        await api.put(
          `/reports/status/${id}`,
          {
            status:
              "approved"
          },
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        )

        toast.success(
          "Report approved"
        )

        fetchReports()

      } catch (err) {

        console.log(err)

        toast.error(
          "Failed approve report"
        )
      }
    }

  // REJECT REPORT

  const rejectReport =
    async (id) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          )

        await api.put(
          `/reports/status/${id}`,
          {
            status:
              "rejected"
          },
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        )

        toast.success(
          "Report rejected"
        )

        fetchReports()

      } catch (err) {

        console.log(err)

        toast.error(
          "Failed reject report"
        )
      }
    }

  // DELETE REPORT

  const deleteReport =
    async (id) => {

      const confirmDelete =
        confirm(
          "Hapus laporan ini?"
        )

      if (!confirmDelete)
        return

      try {

        const token =
          localStorage.getItem(
            "token"
          )

        await api.delete(
          `/reports/${id}`,
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        )

        toast.success(
          "Report deleted"
        )

        fetchReports()

      } catch (err) {

        console.log(err)

        toast.error(
          "Failed delete report"
        )
      }
    }

  const filteredReports =
    reports
      .filter((report) => {

        const matchSearch =
          report.title
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )

        const matchStatus =
          statusFilter ===
          "all"
            ? true
            : report.status ===
              statusFilter

        const matchPriority =
          priorityFilter ===
          "all"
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

        if (
          sortBy ===
          "newest"
        ) {
          return b.id - a.id
        }

        return a.id - b.id
      })

  return (
    <div className="bg-[#F5F7FA] min-h-screen flex">

      <Sidebar />

      <div className="ml-[270px] w-full px-8 py-8">

        {/* HEADER */}

        <div className="mb-10">

          <p className="text-[#628395] font-medium">
            Administrator Panel
          </p>

          <h1 className="text-4xl font-bold text-[#262A53] mt-2">
            Dashboard Admin
          </h1>
        </div>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

          <div className="bg-white rounded-3xl p-6 shadow-sm">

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

          <div className="bg-white rounded-3xl p-6 shadow-sm">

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

          <div className="bg-white rounded-3xl p-6 shadow-sm">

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

          <div className="bg-white rounded-3xl p-6 shadow-sm">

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

        <div className="bg-white rounded-3xl shadow-sm p-6 mb-10">

          <h1 className="text-2xl font-bold text-[#262A53] mb-6">
            Statistik Laporan
          </h1>

          <ReportChart reports={reports} />
        </div>

        {/* REPORT TABLE */}

        <div className="bg-white rounded-3xl shadow-sm p-6 ">

          <h1 className="text-2xl font-bold text-[#262A53] mb-6">
            Manage Reports
          </h1>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b border-gray-100">

                  <th className="text-center py-4 font-semibold text-[#262A53]">
                    Title
                  </th>

                  <th className="text-center py-4 font-semibold text-[#262A53]">
                    User
                  </th>

                  <th className="text-center py-4 font-semibold text-[#262A53]">
                    Status
                  </th>

                  <th className="text-center py-4 font-semibold text-[#262A53]">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>

                {filteredReports.map(
                  (report) => (

                    <tr
                      key={report.id}
                      className="border-b border-gray-50"
                    >

                      <td className="py-5 font-semibold text-[#262A53] text-center">
                        {report.title}
                      </td>

                      <td className="py-5 text-[#628395] text-center">
                        {
                          report.username
                        }
                      </td>

                      <td className="py-5 text-center">

                        <span 
                          className={`px-4 py-2 rounded-full text-sm font-medium ${
                            report.status === 'approved' ? 'bg-green-100 text-green-700' :
                            report.status === 'rejected'  ? 'bg-red-100 text-red-700' :
                            report.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {report.status}
                        </span>

                      </td>

                      <td className="py-5 items-center flex gap-4 justify-center">
                         <button
                            onClick={() =>
                              setSelectedReport(report)
                            }
                            className="px-4 py-2 rounded-xl bg-blue-100 text-blue-600 font-medium"
                          >
                            Detail
                          </button>

                        <div className="flex gap-3">

                          <button
                            onClick={() =>
                              approveReport(
                                report.id
                              )
                            }
                            className="w-10 h-10 rounded-xl bg-green-100 text-green-600 flex items-center justify-center"
                          >
                            <Check size={18} />
                          </button>

                          <button
                            onClick={() =>
                              rejectReport(
                                report.id
                              )
                            }
                            className="w-10 h-10 rounded-xl bg-yellow-100 text-yellow-600 flex items-center justify-center"
                          >
                            <XCircle size={18} />
                          </button>

                          <button
                            onClick={() =>
                              deleteReport(
                                report.id
                              )
                            }
                            className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center"
                          >
                            <Trash2 size={18} />
                          </button>

                        </div>

                      </td>
                    </tr>
                  )
                )}

              </tbody>
            </table>
          </div>
        </div>

        {selectedReport && (

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mt-10">

            <h1 className="text-2xl font-bold text-[#262A53] mb-6">
              Detail Report
            </h1>

            {selectedReport.image && (
              <img
                src={`http://localhost:5000/uploads/${selectedReport.image}`}
                alt="report"
                className="w-full h-64 object-cover rounded-xl"
              />
            )}

            <div className="space-y-4 text-[#262A53]">

              <div>
                <p className="text-sm text-gray-500">
                  Title
                </p>

                <h2 className="text-xl font-bold">
                  {selectedReport.title}
                </h2>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Description
                </p>

                <p>
                  {
                    selectedReport.description
                  }
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Status
                </p>

                <p>
                  {
                    selectedReport.status
                  }
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Priority
                </p>

                <p>
                  {
                    selectedReport.priority
                  }
                </p>
              </div>

              <div className="flex gap-3 pt-4">

                <button
                  onClick={() =>
                    updateStatus(
                      selectedReport.id,
                      "approved"
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-green-100 text-green-600"
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    updateStatus(
                      selectedReport.id,
                      "rejected"
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-red-100 text-red-600"
                >
                  Reject
                </button>

                <button
                  onClick={() =>
                    deleteReport(
                       selectedReport.id
                    )
                  }
                  className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center"
                >
                  <Trash2 size={18} />
                </button>

                <button
                  onClick={() =>
                    setSelectedReport(null)
                  }
                  className="px-5 py-2 rounded-xl bg-gray-200"
                >
                  Tutup
                </button>

              </div>

            </div>

          </div>

        )}
      </div>
    </div>
  )
}