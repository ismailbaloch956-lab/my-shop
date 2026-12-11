"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    if (email === "admin@example.com" && password === "password123") {
      router.push("/dashboard");
    } else {
      setError("Invalid credentials. Try admin@example.com / password123");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold tracking-tight text-white">Khan Electronics</h1>
          <p className="text-indigo-100">Sign in to your account</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6 rounded-2xl bg-white/95 p-8 shadow-2xl">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">Email</label>
            <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">Password</label>
            <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
          </div>
          {error && <p role="alert" className="rounded-lg bg-red-50 py-2 text-center text-sm text-red-600">{error}</p>}
          <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 py-3 font-semibold text-white shadow-lg hover:from-indigo-700 hover:to-purple-700">Sign In</button>
          <p className="text-center text-sm text-gray-500"><Link href="/" className="font-medium text-indigo-600 hover:underline">Back to home</Link></p>
        </form>
      </div>
    </main>
  );
}
