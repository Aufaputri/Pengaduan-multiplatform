"use client"

import { useEffect, useState } from "react"

import axios from "axios"

import Sidebar from "../../components/Sidebar"

import {
  Users,
  ShieldCheck,
  Trash2,
  Crown,
  User,
  Pencil
} from "lucide-react"

export default function UsersPage() {
  const [users, setUsers] =
    useState([])

  const [loading, setLoading] =
    useState(true)

  useEffect(() => {
    fetchUsers()
  }, [])

  const [showModal, setShowModal] =
  useState(false)

  const [isEdit, setIsEdit] =
    useState(false)

  const [selectedId, setSelectedId] =
    useState(null)

  const [formData, setFormData] =
    useState({
      username: "",
      email: "",
      password: "",
      role: "user"
    })

  const createUser = async () => {
    try {
      const token =
        localStorage.getItem("token")

      await axios.post(
        "http://localhost:5000/api/users",
        formData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

      setShowModal(false)

      fetchUsers()
    } catch (err) {
      console.log(err)
    }
  }

  const updateUser = async () => {
    try {
      const token =
        localStorage.getItem("token")

      await axios.put(
        `http://localhost:5000/api/users/${selectedId}`,
        {
          username:
            formData.username,
          email:
            formData.email,
          role:
            formData.role
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

      const currentUser = JSON.parse(
        localStorage.getItem("user")
      )

      if (currentUser?.id === selectedId) {
        const updatedUser = {
          ...currentUser,
          username: formData.username,
          email: formData.email,
          role: formData.role
        }

        localStorage.setItem(
          "user",
          JSON.stringify(updatedUser)
        )

        window.dispatchEvent(
          new Event("userUpdated")
        )
}

      setShowModal(false)

      fetchUsers()
    } catch (err) {
      console.log(err)
    }
  }

  const fetchUsers = async () => {
    try {
      const token =
        localStorage.getItem("token")

      const res = await axios.get(
        "http://localhost:5000/api/users",
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      )

      setUsers(res.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const deleteUser = async (id) => {
    const confirmDelete =
      confirm(
        "Yakin ingin menghapus user ini?"
      )

    if (!confirmDelete) return

    try {
      const token =
        localStorage.getItem("token")

      await axios.delete(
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

  const getRoleColor = (role) => {
    switch (role) {
      case "super_admin":
        return "bg-purple-100 text-purple-700"

      case "admin":
        return "bg-blue-100 text-blue-700"

      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case "super_admin":
        return <Crown size={16} />

      case "admin":
        return <ShieldCheck size={16} />

      default:
        return <User size={16} />
    }
  }

 const currentUser =
  typeof window !== "undefined"
    ? JSON.parse(
        localStorage.getItem("user")
      )
    : null

  return (
    <div className="bg-[#F5F7FA] min-h-screen flex">

      <Sidebar />

      <div className="ml-[270px] w-full p-8">

        {/* HEADER */}

        <div className="flex items-center justify-between mb-10">

          <div>
            <p className="text-[#628395] font-medium">
              Super Admin Panel
            </p>

            <h1 className="text-4xl font-bold text-[#262A53] mt-2">
              Manage Users
            </h1>
          </div>

          <div className="bg-white rounded-2xl px-6 py-4 shadow-sm border border-gray-100 flex items-center gap-3">

            <Users className="text-[#262A53]" />

            <div>
              <p className="text-sm text-[#628395]">
                Total Users
              </p>

              <h1 className="text-2xl font-bold text-[#262A53]">
                {users.length}
              </h1>
            </div>

            <button
              onClick={() => {
                setIsEdit(false)

                setFormData({
                  username: "",
                  email: "",
                  password: "",
                  role: "user"
                })

                setShowModal(true)
              }}
              className="bg-[#262A53] text-white px-5 py-3 rounded-2xl shadow-lg"
            >
              Add User +
            </button>

          </div>
        </div>

        {/* TABLE */}

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">

          {loading ? (
            <div className="p-10 text-center text-[#628395]">
              Loading users...
            </div>
          ) : (
            <table className="w-full">

              <thead className="bg-[#F8FAFC] border-b border-gray-100">

                <tr>
                  <th className="text-left px-6 py-5 text-[#628395] font-semibold">
                    User
                  </th>

                  <th className="text-left px-6 py-5 text-[#628395] font-semibold">
                    Email
                  </th>

                  <th className="text-left px-6 py-5 text-[#628395] font-semibold">
                    Role
                  </th>

                  <th className="text-center px-6 py-5 text-[#628395] font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>

                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-100 hover:bg-[#F9FAFB] transition-all"
                  >

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-4">

                        <div className="w-12 h-12 rounded-2xl bg-[#262A53] text-white flex items-center justify-center font-bold text-lg">
                          {user.username[0]}
                        </div>

                        <div>
                          <h1 className="font-semibold text-[#262A53]">
                            {user.username}
                          </h1>

                          <p className="text-sm text-[#628395]">
                            ID: {user.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-[#628395]">
                      {user.email}
                    </td>

                    <td className="px-6 py-5">

                      <span
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold ${getRoleColor(
                          user.role
                        )}`}
                      >
                        {getRoleIcon(user.role)}

                        {user.role}
                      </span>
                    </td>

                  <td className="px-6 py-5 text-center">

                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() => {
                            setIsEdit(true)

                            setSelectedId(user.id)

                            setFormData({
                              username:
                                user.username,
                              email:
                                user.email,
                              password: "",
                              role:
                                user.role
                            })

                            setShowModal(true)
                          }}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-3 rounded-2xl"
                        >
                          <Pencil size={18} />
                        </button>

                        {user.id !== currentUser.id && (
                          <button
                            onClick={() =>
                              deleteUser(user.id)
                            }
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-2xl"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}

                      </div>
                  </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white w-full max-w-md rounded-3xl p-6">

            <h1 className="text-2xl font-bold text-[#262A53] mb-6">

              {isEdit
                ? "Edit User"
                : "Add User"}

            </h1>

            <div className="space-y-4 text-[#262453]">

              <input
                type="text"
                placeholder="Username"
                value={
                  formData.username
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    username:
                      e.target.value
                  })
                }
                className="w-full border rounded-2xl p-4"
              />

              <input
                type="email"
                placeholder="Email"
                value={
                  formData.email
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email:
                      e.target.value
                  })
                }
                className="w-full border rounded-2xl p-4"
              />

              {!isEdit && (
                <input
                  type="password"
                  placeholder="Password"
                  value={
                    formData.password
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password:
                        e.target.value
                    })
                  }
                  className="w-full border rounded-2xl p-4"
                />
              )}

              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    role:
                      e.target.value
                  })
                }
                className="w-full border rounded-2xl p-4"
              >
                <option value="user">
                  User
                </option>

                <option value="admin">
                  Admin
                </option>

                <option value="super_admin">
                  Super Admin
                </option>
              </select>

              <div className="flex gap-3">

                <button
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="flex-1 border rounded-2xl py-3"
                >
                  Cancel
                </button>

                <button
                  onClick={
                    isEdit
                      ? updateUser
                      : createUser
                  }
                  className="flex-1 bg-[#262A53] text-white rounded-2xl py-3"
                >
                  {isEdit
                    ? "Update"
                    : "Create"}
                </button>

              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}