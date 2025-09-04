import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow">
      <Link to="/" className="font-bold text-xl text-blue-600">Outbreak Dashboard</Link>
      
      <div className="space-x-4">
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>

        {user ? (
          <>
            <span className="font-semibold">Hi, {user.username}</span>
            <button 
              onClick={logout} 
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/signup" className="hover:underline">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
