"use client"

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet"

import { useRouter } from "next/navigation"

export default function ReportMap({
  reports
}) {
  const router = useRouter()

  return (
    <MapContainer
      center={[-6.4025, 106.7942]}
      zoom={12}
      maxBounds={[
        [-6.55, 106.70],
        [-6.30, 106.90]
      ]}
      maxBoundsViscosity={1.0}
      style={{
        height: "500px",
        width: "100%"
      }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {reports.map((report) => (
        <Marker
          key={report.id}
          position={[
            report.latitude,
            report.longitude
          ]}
        >
          <Popup>
            <div>
              <h1 className="font-bold">
                {report.title}
              </h1>

              <p>
                {report.description}
              </p>

              <button
                onClick={() =>
                  router.push(
                    `/reports/${report.id}`
                  )
                }
                className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
              >
                Detail
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}