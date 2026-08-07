"use client"

import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Navbar() {
  const router = useRouter()

  const [dashboardPath, setDashboardPath] =
    useState("/dashboard")

  useEffect(() => {
    const storedUser =
      localStorage.getItem("user")

    if (storedUser) {
      const user =
        JSON.parse(storedUser)

      setDashboardPath(
        user.role === "super_admin"
          ? "/super-admin"
          : user.role === "admin"
          ? "/admin"
          : "/dashboard"
      )
    }
  }, [])

  return (
    <div className="bg-white border-b border-gray-100 px-6 py-4">
      <button
        onClick={() =>
          router.push(
            dashboardPath
          )
        }
        className="flex items-center gap-2 text-[#262A53] font-medium"
      >
        <ArrowLeft size={20} />
        Back to Dashboard
      </button>
    </div>
  )
}