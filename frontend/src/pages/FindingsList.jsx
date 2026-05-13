import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

const statusStyles = {
  Open: "bg-red-100 text-red-700 border-red-200",
  "In Progress": "bg-amber-100 text-amber-700 border-amber-200",
  Resolved: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

export default function FindingsList() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterSeverity, setFilterSeverity] = useState("");

  useEffect(() => {
    fetchAll();
  }, []);

  async function fetchAll() {
    const res = await API.get("/findings");
    setList(res.data);
  }

  async function search() {
    if (!q) return fetchAll();
    const res = await API.get("/findings/search", { params: { q } });
    setList(res.data);
  }

  const visible = list.filter(
    (i) =>
      (filterStatus ? i.status === filterStatus : true) &&
      (filterSeverity ? i.severity === filterSeverity : true),
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl">Findings</h1>
        <Link
          to="/findings/new"
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          New Finding
        </Link>
      </div>

      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="flex gap-2">
          <input
            className="border p-2 flex-1"
            placeholder="Search title"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button className="bg-gray-800 text-white px-3" onClick={search}>
            Search
          </button>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border p-2"
          >
            <option value="">All Status</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="border p-2"
          >
            <option value="">All Severity</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-2">Title</th>
              <th className="p-2">Severity</th>
              <th className="p-2">Status</th>
              <th className="p-2">Created</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((f) => (
              <tr key={f.id} className="border-t">
                <td className="p-2">{f.title}</td>
                <td className="p-2">{f.severity}</td>
                <td className="p-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[f.status] || "bg-slate-100 text-slate-700 border-slate-200"}`}
                  >
                    {f.status}
                  </span>
                </td>
                <td className="p-2">
                  {new Date(f.createdDate).toLocaleString()}
                </td>
                <td className="p-2">
                  <Link to={`/findings/${f.id}`} className="text-blue-600 mr-2">
                    View
                  </Link>
                  <Link
                    to={`/findings/${f.id}/edit`}
                    className="text-green-600"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
