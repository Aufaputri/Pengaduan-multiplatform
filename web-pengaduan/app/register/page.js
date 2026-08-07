"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import api from "../../services/api"
import Link from "next/link"

export default function RegisterPage() {
  const router = useRouter()

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleRegister = async (e) => {
    e.preventDefault()

    try {
      await api.post("/auth/register", {
        username,
        email,
        password
      })

      alert("Register success")

      router.push("/login")
    } catch (err) {
      console.log(err)

      alert("Register failed")
    }
  }

  return (
  <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center px-5">

    <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 p-8">

      <div className="mb-8 text-center">

        <div className="w-20 h-20 bg-[#262A53] rounded-3xl flex items-center justify-center mx-auto mb-5 shadow-lg">
          <h1 className="text-3xl font-bold text-white">
            P
          </h1>
        </div>

        <h1 className="text-4xl font-bold text-[#262A53]">
          Create Account
        </h1>

        <p className="text-[#628395] mt-3">
          Daftar untuk mulai menggunakan
          sistem pengaduan masyarakat
        </p>
      </div>

      <form
        onSubmit={handleRegister}
        className="space-y-5"
      >

        <div>
          <label className="text-sm font-medium text-[#262A53] block mb-2">
            Username
          </label>

          <input
            type="text"
            placeholder="Masukkan username"
            className="w-full h-14 px-4 rounded-2xl border border-gray-200 bg-[#F9FAFB] outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53]"
            onChange={(e) =>
              setUsername(
                e.target.value
              )
            }
          />
        </div>

        <div>
          <label className="text-sm font-medium text-[#262A53] block mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Masukkan email"
            className="w-full h-14 px-4 rounded-2xl border border-gray-200 bg-[#F9FAFB] outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53]"
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
          />
        </div>

        <div>
          <label className="text-sm font-medium text-[#262A53] block mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Masukkan password"
            className="w-full h-14 px-4 rounded-2xl border border-gray-200 bg-[#F9FAFB] outline-none focus:ring-2 focus:ring-[#262A53] text-[#262A53]"
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
          />
        </div>

        <button
          className="w-full h-14 bg-[#262A53] hover:bg-[#1d2142] transition-all duration-300 text-white rounded-2xl font-semibold shadow-lg"
        >
          Register
        </button>
      </form>

      <p className="text-center text-[#628395] mt-8">
        Sudah punya akun?{" "}

        <Link
          href="/login"
          className="text-[#262A53] font-semibold hover:underline">
          Login
        </Link>
      </p>
    </div>
  </div>
)
}