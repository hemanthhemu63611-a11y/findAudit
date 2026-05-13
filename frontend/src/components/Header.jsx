import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const [profileName, setProfileName] = useState("Guest");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedName = localStorage.getItem("profileName");
    const storedEmail = localStorage.getItem("profileEmail");
    const derivedName = storedName || (storedEmail ? storedEmail.split("@")[0] : "Guest");
    setProfileName(derivedName);
  }, []);

  const initials = profileName
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("profileName");
    localStorage.removeItem("profileEmail");
    setOpen(false);
    navigate("/login");
  }

  return (
    <header className="border-b border-slate-200 bg-slate-950 text-white shadow-lg shadow-slate-900/10">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-xl font-semibold tracking-tight text-white">
          Audit Finding Tracker
        </Link>
        <nav className="flex items-center gap-4">
          <Link to="/dashboard" className="text-sm text-slate-200 transition hover:text-white">
            Dashboard
          </Link>
          <Link to="/findings" className="text-sm text-slate-200 transition hover:text-white">
            Findings
          </Link>
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white transition hover:border-slate-500 hover:bg-slate-800"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-sm font-bold text-slate-950">
                {initials || "G"}
              </span>
              <span className="hidden sm:block">Profile</span>
            </button>
            {open && (
              <div className="absolute right-0 top-12 w-48 rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-xl">
                <p className="text-xs uppercase tracking-wide text-slate-500">Signed in as</p>
                <p className="mt-1 text-sm font-semibold">{profileName}</p>
                <button
                  type="button"
                  onClick={logout}
                  className="mt-3 w-full rounded-xl bg-slate-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
