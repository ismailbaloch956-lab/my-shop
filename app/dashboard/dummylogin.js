"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DummyLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin@example.com" && password === "password123") {
      router.push("/dashboard");
    } else {
      setError("Invalid credentials. Try admin@example.com / password123");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-2 text-white">
            <span className="text-yellow-300"></span>khan Electronics
          </h1>
          <p className="text-teal-100">Dummy Login (for testing)</p>
        </div>

        <form
          onSubmit={handleLogin}
          className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-8 space-y-6"
        >
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50 text-gray-900"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2 text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password123"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50 text-gray-900"
              required
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 text-center bg-red-50 py-2 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-700 transition-all shadow-lg"
          >
            Sign In
          </button>

          <p className="text-center text-xs text-gray-500">
            Dummy credentials: admin@example.com / password123
          </p>
        </form>
      </div>
    </main>
  );
}
