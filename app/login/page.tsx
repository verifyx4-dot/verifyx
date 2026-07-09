"use client";

import Link from "next/link";

export default function Login() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-gray-900 p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-blue-500">
          Login
        </h1>

        <p className="text-center text-gray-400 mt-2">
          Welcome back to VerifyX
        </p>

        <form className="mt-8 space-y-5">

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 outline-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 p-3 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>

        </form>

        <p className="text-center text-gray-400 mt-6">
          Don't have an account?{" "}
          <Link href="/signup" className="text-blue-400">
            Sign Up
          </Link>
        </p>

      </div>
    </main>
  );
}