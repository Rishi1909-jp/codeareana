import React from "react";

export default function Landing() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">🌍 AI-powered Outbreak Prediction</h1>
      <p className="text-lg text-gray-600 mb-6">
        Predict, prepare, and protect with real-time disease outbreak forecasts.
      </p>
      <a
        href="/dashboard"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        Get Started
      </a>
    </div>
  );
}
