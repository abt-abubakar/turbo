"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { loginUser } from "../api";
import { useAuth } from "../providers/AuthContext";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginUser(email, password);
      await refreshUser();

      const next = searchParams.get("next");
      const destination =
        next?.startsWith("/") && !next.startsWith("//")
          ? next
          : "/";

      router.replace(destination);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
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
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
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
        {loading ? "PLEASE WAIT..." : "LOGIN"}
      </button>

      <p className="text-center text-sm text-white/50">
        Don't have an account?{" "}
        <Link href="/register" className="text-white underline">
          Sign up
        </Link>
      </p>
    </form>
  );
}