"use client"

import Link from "next/link"

import { usePathname } from "next/navigation"

import {
  LayoutDashboard,
  FilePlus2,
  User,
  Shield,
  Users,
  LogOut,
  FileText
} from "lucide-react"

import toast from "react-hot-toast"

import { useEffect, useState } from "react"

export default function Sidebar() {

  const pathname =
    usePathname()

  const [user, setUser] =
    useState(null)

  useEffect(() => {
    const loadUser = () => {
      const storedUser =
        localStorage.getItem("user")

      if (storedUser) {
        setUser(
          JSON.parse(storedUser)
        )
      }
    }

    loadUser()

    window.addEventListener(
      "userUpdated",
      loadUser
    )

    return () => {
      window.removeEventListener(
        "userUpdated",
        loadUser
      )
    }
  }, [])

  const logout = () => {
    const confirmLogout =
      confirm(
        "Yakin ingin logout?"
      )

    if (!confirmLogout)
      return

    localStorage.removeItem(
      "token"
    )

    localStorage.removeItem(
      "user"
    )

    toast.success(
      "Logout success"
    )

    window.location.href =
      "/login"
  }

  const menus = [

    {
      name: "Dashboard",
      icon:
        LayoutDashboard,
      href:
        user?.role ===
        "admin"
          ? "/admin"
          : user?.role ===
            "super_admin"
          ? "/super-admin"
          : "/dashboard"
    },

    {
      name:
        "Create Report",
      icon: FilePlus2,
      href:
        "/reports/create"
    },

    {
      name: "Profile",
      icon: User,
      href: "/profile"
    }
  ]

  // SUPER ADMIN ONLY

  if (
    user?.role ===
    "super_admin"
  ) {

    menus.push({
      name:
        "Manage Users",
      icon: Users,
      href:
        "/super-admin/users"
    })
  }

  return (
    <div className="fixed left-0 top-0 w-[270px] h-screen bg-[#262A53] text-white flex flex-col justify-between shadow-2xl z-50">

      {/* TOP */}

      <div>

        {/* LOGO */}

        <div className="h-[90px] flex items-center px-8 border-b border-white/10">

          <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg">

            <Shield className="text-[#262A53]" />
          </div>

          <div className="ml-4">

            <h1 className="text-xl font-bold">
              Pengaduan
            </h1>

            <p className="text-sm text-white/60">
              Management System
            </p>
          </div>
        </div>

        {/* USER */}

        <div className="px-6 py-6 border-b border-white/10">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-xl font-bold">

              {
                user?.username?.[0]
              }
            </div>

            <div>

              <h2 className="font-semibold">
                {
                  user?.username
                }
              </h2>

              <p className="text-sm text-white/60 capitalize">
                {user?.role}
              </p>
            </div>
          </div>
        </div>

        {/* MENU */}

        <div className="p-4 space-y-2">

          {menus.map(
            (menu, index) => {

              const Icon =
                menu.icon

              const active =
                pathname ===
                menu.href

              return (

                <Link
                  key={index}
                  href={menu.href}
                  className={`flex items-center gap-4 px-5 h-14 rounded-2xl transition-all duration-300 ${
                    active
                      ? "bg-white text-[#262A53] shadow-lg"
                      : "hover:bg-white/10 text-white"
                  }`}
                >

                  <Icon size={22} />

                  <span className="font-medium">
                    {menu.name}
                  </span>
                </Link>
              )
            }
          )}
        </div>
      </div>

      {/* BOTTOM */}

      <div className="p-5 border-t border-white/10">

        <button
          onClick={logout}
          className="w-full bg-red-500 hover:bg-red-600 transition-all duration-300 py-4 rounded-2xl text-white font-semibold flex items-center justify-center gap-3 shadow-lg"
        >

          <LogOut size={20} />

          Logout
        </button>
      </div>
    </div>
  )
}