"use client"

import { useEffect, useState } from "react"

import axios from "axios"

import Sidebar from "../components/Sidebar"

import {
  User,
  Mail,
  ShieldCheck,
  FileText
} from "lucide-react"

export default function ProfilePage() {
  const [user, setUser] =
    useState(null)

  const [reports, setReports] =
    useState([])

  const [username, setUsername] =
    useState("")

  const [email, setEmail] =
    useState("")

  const [currentUser, setCurrentUser] =
    useState(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  useEffect(() => {
    fetchReports()
  }, [])

 useEffect(() => {
    const storedUser =
      localStorage.getItem("user")

    if (storedUser) {
      const parsedUser =
        JSON.parse(storedUser)

      setCurrentUser(parsedUser)
    }
  }, [])

  const userReports =
    reports.filter(
      report =>
        report.user_id ===
        currentUser?.id
    )

  const fetchReports = async () => {
    try {
      const token =
        localStorage.getItem("token")

      const res = await axios.get(
        "http://localhost:5000/api/reports",
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

      setReports(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchProfile = async () => {
    try {
      const token =
        localStorage.getItem("token")

      const res = await axios.get(
        "http://localhost:5000/api/auth/me",
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

      setUser(res.data)

      setUsername(
        res.data.username
      )

      setEmail(res.data.email)
    } catch (error) {
      console.log(error)
    }
  }

  const updateProfile = async (
    e
  ) => {
    e.preventDefault()

    try {
      const token =
        localStorage.getItem("token")

      const response = await axios.put(
        "http://localhost:5000/api/auth/profile",
        {
          username,
          email
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      )

      window.dispatchEvent(
        new Event("userUpdated")
      )

      alert("Profile updated")

      fetchProfile()
    } catch (error) {
      console.log(error)
    }
  }

  const logout = () => {
    localStorage.removeItem(
      "token"
    )

    window.location.href =
      "/login"
  }

  if (!user) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#F5F7FA] text-[#262A53] text-xl font-semibold">
        Loading...
      </div>
    )
  }

  return (
    <div className="bg-[#F5F7FA] min-h-screen flex">

      <Sidebar />

      <div className="ml-[270px] w-full p-8 flex justify-center">

        <div className="w-full max-w-4xl">

        <h1 className="text-4xl font-bold text-[#262A53] mb-8">
          My Profile
        </h1>

        <div className="bg-white/90 backdrop-blur-xl rounded-[32px] shadow-xl border border-white p-6 max-w-4xl">

          {/* HEADER */}

          <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10">

            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#262A53] to-[#3D4A80] flex items-center justify-center text-white text-4xl font-bold shadow-lg">
              {user.username[0]}
            </div>

            <div>
              <h1 className="text-3xl font-bold text-[#262A53]">
                {user.username}
              </h1>

              <p className="text-[#628395] mt-2">
                {user.email}
              </p>

              <span className="inline-block mt-4 bg-[#EEF2FF] text-[#262A53] px-4 py-2 rounded-2xl text-sm font-semibold capitalize">
                {user.role}
              </span>
            </div>
          </div>

          {/* STATS */}

          <div className="grid md:grid-cols-3 gap-5 mb-10">

            <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-gray-100">

              <FileText className="text-[#262A53] mb-4" />

              <p className="text-sm text-[#628395]">
                Reports
              </p>

              <h1 className="text-3xl font-bold text-[#262A53] mt-2">
                {userReports.length}
              </h1>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-gray-100">

              <ShieldCheck className="text-green-500 mb-4" />

              <p className="text-sm text-[#628395]">
                Role
              </p>

              <h1 className="text-2xl font-bold text-[#262A53] mt-2 capitalize">
                {user.role}
              </h1>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-gray-100">

              <User className="text-[#262A53] mb-4" />

              <p className="text-sm text-[#628395]">
                Status
              </p>

              <h1 className="text-2xl font-bold text-green-500 mt-2">
                Active
              </h1>
            </div>
          </div>

          {/* FORM */}

          <form
            onSubmit={updateProfile}
            className="space-y-6"
          >

            <div>
              <label className="flex items-center gap-2 mb-3 font-semibold text-[#262A53]">

                <User size={18} />

                Username
              </label>

              <input
                type="text"
                className="w-full border border-gray-200 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#262A53] bg-white shadow-sm text-[#262A53]"
                value={username}
                onChange={(e) =>
                  setUsername(
                    e.target.value
                  )
                }
              />
            </div>

            <div>
              <label className="flex items-center gap-2 mb-3 font-semibold text-[#262A53]">

                <Mail size={18} />

                Email
              </label>

              <input
                type="email"
                className="w-full border border-gray-200 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-[#262A53] bg-white shadow-sm text-[#262A53]"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
              />
            </div>

            <button
              className="bg-[#262A53] hover:bg-[#1E2245] transition-all duration-300 text-white px-6 py-4 rounded-2xl w-full font-semibold shadow-lg"
            >
              Update Profile
            </button>
          </form>

          <button
            onClick={logout}
            className="mt-5 bg-red-500 hover:bg-red-600 transition-all duration-300 text-white px-6 py-4 rounded-2xl w-full font-semibold shadow-lg"
          >
            Logout
          </button>
        </div>
        </div>
      </div>
    </div>
  )
}