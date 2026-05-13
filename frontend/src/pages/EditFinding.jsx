import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

export default function EditFinding() {
  const { id } = useParams();
  const [f, setF] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    API.get(`/findings/${id}`).then((r) => setF(r.data));
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    await API.put(`/findings/${id}`, f);
    nav("/findings");
  }

  if (!f) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl bg-white p-6 rounded shadow">
      <h2 className="text-xl mb-4">Edit Finding</h2>
      <form onSubmit={submit}>
        <input
          className="w-full p-2 border mb-2"
          value={f.title}
          onChange={(e) => setF({ ...f, title: e.target.value })}
        />
        <textarea
          className="w-full p-2 border mb-2"
          value={f.description}
          onChange={(e) => setF({ ...f, description: e.target.value })}
        />
        <input
          className="w-full p-2 border mb-2"
          value={f.category}
          onChange={(e) => setF({ ...f, category: e.target.value })}
        />
        <div className="flex gap-2 mb-2">
          <select
            value={f.severity}
            onChange={(e) => setF({ ...f, severity: e.target.value })}
            className="border p-2"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <select
            value={f.status}
            onChange={(e) => setF({ ...f, status: e.target.value })}
            className="border p-2"
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
