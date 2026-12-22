"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUser } from "../api";
import { useAuth } from "../providers/AuthContext";

export default function RegisterForm() {
  const router = useRouter();
  const { refreshUser } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await registerUser(name, email, password);
      await refreshUser();
      router.replace("/");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
      <div>
        <label className="mb-2 block text-sm text-white/70">Name</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-white"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/70">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-white"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/70">Password</label>
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 6 characters"
          className="w-full border border-white/20 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-white"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-white py-4 text-sm font-semibold text-black hover:bg-white/80 disabled:opacity-50"
      >
        {loading ? "PLEASE WAIT..." : "CREATE ACCOUNT"}
      </button>

      <p className="text-center text-sm text-white/50">
        Already have an account?{" "}
        <Link href="/login" className="text-white underline">
          Login
        </Link>
      </p>
    </form>
  );
}