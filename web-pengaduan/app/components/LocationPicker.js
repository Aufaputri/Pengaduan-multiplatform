"use client"

import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap
} from "react-leaflet"

import { useState, useEffect } from "react"

function ChangeMapView({
  position
}) {
  const map = useMap()

  useEffect(() => {
    if (position) {
      map.flyTo(position, 15)
    }
  }, [position, map])

  return null
}

function SearchLocation({
  setPosition
}) {
  const [search, setSearch] =
    useState("")

  const map = useMap()

  const handleSearch =
    async () => {
      if (!search) return

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${search}, Depok`
        )

        const data =
          await res.json()

        if (data.length > 0) {
          const lat =
            parseFloat(
              data[0].lat
            )

          const lon =
            parseFloat(
              data[0].lon
            )

          setPosition([lat, lon])

          map.flyTo(
            [lat, lon],
            15
          )
        } else {
          alert(
            "Lokasi tidak ditemukan"
          )
        }
      } catch (err) {
        console.log(err)
      }
    }

  return (
    <div className="absolute top-4 left-4 z-[1000] flex gap-2">

      <input
        type="text"
        placeholder="Cari lokasi..."
        className="bg-white px-4 h-12 rounded-xl shadow border outline-none w-[250px]"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      <button
        onClick={handleSearch}
        className="bg-[#262A53] text-white px-5 rounded-xl"
      >
        Cari
      </button>
    </div>
  )
}

function LocationMarker({
  position,
  setPosition
}) {
  useMapEvents({
    click(e) {
      setPosition([
        e.latlng.lat,
        e.latlng.lng
      ])
    }
  })

  return position ? (
    <Marker position={position} />
  ) : null
}

export default function LocationPicker({
  position,
  setPosition
}) {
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
        height: "400px",
        width: "100%"
      }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <ChangeMapView
        position={position}
      />

      <LocationMarker
        position={position}
        setPosition={setPosition}
      />
    </MapContainer>
  )
}