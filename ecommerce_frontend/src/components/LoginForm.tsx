"use client";

import Link from "next/link";
import { useState } from "react";
//use React form
export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    console.log({
      email,
      password,
    });
  };

  return (
    <form
      onSubmit={handleLogin}
      className="space-y-5"
    >
      <div>
        <label className="font-medium">Email</label>

        <input
          type="email"
          placeholder="john@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded-lg mt-2 p-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="font-medium">Password</label>

        <input
          type="password"
          placeholder="********"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded-lg mt-2 p-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"
      >
        Login
      </button>

      <p className="text-center text-gray-500">
        Dont have an account?{" "}
        <Link
          href="/signup"
          className="text-blue-600 font-semibold"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
}