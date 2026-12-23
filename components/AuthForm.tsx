"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import Link from "next/link";

export default function AuthForm({
  mode,
}: {
  mode: "login" | "register";
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      window.location.replace(
        mode === "login" ? "/dashboard" : "/login"
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unexpected error"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-6 text-white">
      <form
        onSubmit={submit}
        className="w-full max-w-md space-y-5 rounded-3xl border border-slate-800 bg-slate-900 p-8"
      >
        <p className="font-semibold text-cyan-400">
          SpaceTrack
        </p>

        <h1 className="text-3xl font-bold">
          {mode === "login"
            ? "Welcome back"
            : "Create account"}
        </h1>

        {mode === "register" && (
          <input
            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3"
            placeholder="Full name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}

        <input
          type="email"
          className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3"
          placeholder="Email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3"
          placeholder="Password"
          autoComplete={
            mode === "login"
              ? "current-password"
              : "new-password"
          }
          minLength={mode === "register" ? 15 : undefined}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p className="rounded-xl bg-red-500/10 p-3 text-red-400">
            {error}
          </p>
        )}

        <button
          disabled={loading}
          className="w-full rounded-xl bg-cyan-600 p-3 font-semibold hover:bg-cyan-500 disabled:opacity-50"
        >
          {loading
            ? "Please wait..."
            : mode === "login"
              ? "Sign In"
              : "Register"}
        </button>

        <Link
          className="block text-center text-cyan-400"
          href={mode === "login" ? "/register" : "/login"}
        >
          {mode === "login"
            ? "Create an account"
            : "Already have an account?"}
        </Link>
      </form>
    </main>
  );
}