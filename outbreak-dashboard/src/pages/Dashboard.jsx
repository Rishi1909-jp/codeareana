import React from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const sampleData = [
  { name: "Jan", cases: 400 },
  { name: "Feb", cases: 300 },
  { name: "Mar", cases: 600 },
  { name: "Apr", cases: 800 },
  { name: "May", cases: 700 },
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-8">
      {/* Page Title */}
      <motion.h1
        className="text-3xl font-bold"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        📊 Outbreak Dashboard
      </motion.h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          className="p-6 bg-white shadow rounded-2xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-lg font-semibold">Total Cases</h2>
          <p className="text-2xl font-bold text-blue-600">12,450</p>
        </motion.div>

        <motion.div
          className="p-6 bg-white shadow rounded-2xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-lg font-semibold">Recovered</h2>
          <p className="text-2xl font-bold text-green-600">9,320</p>
        </motion.div>

        <motion.div
          className="p-6 bg-white shadow rounded-2xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-lg font-semibold">Deaths</h2>
          <p className="text-2xl font-bold text-red-600">780</p>
        </motion.div>
      </div>

      {/* Charts & Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart */}
        <motion.div
          className="p-6 bg-white shadow rounded-2xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-lg font-semibold mb-4">Cases Over Time</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={sampleData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="cases" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Map */}
        <motion.div
          className="p-6 bg-white shadow rounded-2xl h-[300px]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-lg font-semibold mb-4">Outbreak Map</h2>
          <MapContainer
            center={[20, 77]} // Centered on India
            zoom={4}
            className="h-[220px] w-full rounded-lg"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
          </MapContainer>
        </motion.div>
      </div>
    </div>
  );
}
