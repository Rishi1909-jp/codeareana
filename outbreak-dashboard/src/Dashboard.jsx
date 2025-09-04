import React, { useState } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  // 🔹 State to store filter values
  const [filters, setFilters] = useState({
    state: "",
    disease: "",
    week: "",
    year: ""
  });

  // 🔹 Handle dropdown change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Example dummy chart data (later link to backend)
  const data = [
    { week: "Week 1", cases: 20 },
    { week: "Week 2", cases: 35 },
    { week: "Week 3", cases: 50 },
    { week: "Week 4", cases: 40 },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">📊 Disease Outbreak Dashboard</h1>

      {/* Filters Section */}
      <div className="bg-white p-6 rounded-xl shadow border mb-8">
        <h3 className="font-semibold mb-4">🔎 Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* State Dropdown */}
          <select
            name="state"
            value={filters.state}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          >
            <option value="">Select State</option>
            <option>Maharashtra</option>
            <option>Delhi</option>
            <option>Karnataka</option>
            <option>Tamil Nadu</option>
          </select>

          {/* Disease Dropdown */}
          <select
            name="disease"
            value={filters.disease}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          >
            <option value="">Select Disease</option>
            <option>Malaria</option>
            <option>Dengue</option>
            <option>Cholera</option>
            <option>Flu</option>
          </select>

          {/* Week Dropdown */}
          <select
            name="week"
            value={filters.week}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          >
            <option value="">Select Week</option>
            <option>Week 1</option>
            <option>Week 2</option>
            <option>Week 3</option>
            <option>Week 4</option>
          </select>

          {/* Year Dropdown */}
          <select
            name="year"
            value={filters.year}
            onChange={handleChange}
            className="border rounded-lg px-4 py-2"
          >
            <option value="">Select Year</option>
            <option>2023</option>
            <option>2024</option>
            <option>2025</option>
          </select>
        </div>
      </div>

      {/* Example Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">Total Cases</h3>
          <p className="text-2xl font-bold mt-2">2,430</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">Predicted Risk</h3>
          <p className="text-2xl font-bold mt-2">High</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">Affected Regions</h3>
          <p className="text-2xl font-bold mt-2">12</p>
        </motion.div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h3 className="font-semibold mb-4">📈 Weekly Cases</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="cases" stroke="#2563eb" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Debugging: Show selected filters */}
      <div className="bg-gray-100 p-4 rounded-lg mt-6">
        <p className="text-gray-700">✅ Current Filters:</p>
        <pre className="text-sm text-gray-800">{JSON.stringify(filters, null, 2)}</pre>
      </div>
    </div>
  );
}
