"use client";

import { useState } from "react";

export default function LogoutButton() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function logout() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      window.location.replace("/login");
    } catch {
      setError("Logout failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={logout}
        disabled={loading}
        className="rounded-xl bg-red-600 px-5 py-3 text-white disabled:opacity-50"
      >
        {loading ? "Logging out" : "Logout"}
      </button>

      {error && (
        <p className="mt-2 text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}