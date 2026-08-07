"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export default function ReportCard({
  report,
  onClick
}) {
  const statusColor = {
    pending:
      "bg-yellow-500",
    approved:
      "bg-green-500",
    rejected:
      "bg-red-500",
    completed:
      "bg-blue-500"
  }

  return (
    <Link
      href={`/reports/${report.id}`}
    >
      <motion.div
        onClick={onClick}
        whileHover={{
          scale: 1.03
        }}
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
      >
        <img
          src={`http://localhost:5000/uploads/${report.image}`}
          className="w-full h-[220px] object-cover"
        />

        <div className="p-5">

          <div className="flex justify-between items-center">

            <h1 className="text-xl font-bold text-[#262453]">
              {report.title}
            </h1>

            <span
              className={`${statusColor[report.status]} text-white px-3 py-1 rounded-full text-sm`}
            >
              {report.status}
            </span>
          </div>

          <p className="text-gray-600 mt-3 line-clamp-3">
            {report.description}
          </p>

          <div className="flex justify-between items-center mt-5">

            <p className="text-sm text-gray-500">
              {report.username}
            </p>

            <p className="font-medium text-sm capitalize text-[#262453]">
              {report.priority}
            </p>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}