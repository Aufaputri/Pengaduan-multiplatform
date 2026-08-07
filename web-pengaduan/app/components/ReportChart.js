"use client"

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts"

export default function ReportChart({
  reports
}) {
  const data = [
    {
      name: "Pending",
      value: reports.filter(
        (r) => r.status === "pending"
      ).length
    },

    {
      name: "Approved",
      value: reports.filter(
        (r) =>
          r.status === "approved"
      ).length
    },

    {
      name: "Rejected",
      value: reports.filter(
        (r) =>
          r.status === "rejected"
      ).length
    },

    {
      name: "Completed",
      value: reports.filter(
        (r) =>
          r.status === "completed"
      ).length
    }
  ]

  const COLORS = [
    "#eab308",
    "#22c55e",
    "#ef4444",
    "#3b82f6"
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-5">
      <h1 className="text-2xl font-bold mb-5 text-black">
        Report Statistics
      </h1>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label
          >
            {data.map(
              (entry, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[index]
                  }
                />
              )
            )}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}