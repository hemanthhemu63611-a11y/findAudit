import React, { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  function getErrorMessage(err) {
    return err?.response?.data?.error || err?.response?.data?.message || "Login failed. Check your email and password.";
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("profileEmail", email.trim());
      if (!localStorage.getItem("profileName")) {
        localStorage.setItem("profileName", email.split("@")[0] || "Guest");
      }
      nav("/dashboard");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto mt-12 max-w-md rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
      <h2 className="text-2xl font-semibold mb-2">Login</h2>
      <p className="mb-4 text-sm text-slate-500">Access your audit tracker workspace.</p>
      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      <form onSubmit={submit}>
        <input
          className="mb-2 w-full rounded-lg border border-slate-300 p-3 outline-none transition focus:border-blue-500"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="mb-2 w-full rounded-lg border border-slate-300 p-3 outline-none transition focus:border-blue-500"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <div className="mt-4 text-sm text-slate-600">
        Don&apos;t have an account? <Link to="/register" className="font-semibold text-blue-600 hover:underline">Sign up</Link>
      </div>
    </div>
  );
}
