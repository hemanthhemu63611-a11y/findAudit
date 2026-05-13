import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreateFinding() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [severity, setSeverity] = useState("Low");
  const [status, setStatus] = useState("Open");
  const [file, setFile] = useState(null);
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    const form = new FormData();
    const payload = { title, description, category, severity, status };
    form.append(
      "data",
      new Blob([JSON.stringify(payload)], { type: "application/json" }),
    );
    if (file) form.append("file", file);
    const res = await API.post("/findings", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    nav("/findings");
  }

  async function genAI() {
    if (!title.trim()) {
      alert("Please enter a title before generating a description.");
      return;
    }

    try {
      const res = await API.post("/ai/generate-description", { title });
      setDescription(res.data.description || "");
    } catch (err) {
      console.error(err);
      alert("Unable to generate AI description. Please try again later.");
    }
  }

  async function recs() {
    if (!description.trim()) {
      alert("Please enter or generate a description before requesting recommendations.");
      return;
    }

    try {
      const res = await API.post("/ai/recommendations", { description });
      const recs = Array.isArray(res.data.recommendations)
        ? res.data.recommendations
        : [res.data.recommendations];
      alert("Recommendations:\n" + recs.join("\n"));
    } catch (err) {
      console.error(err);
      alert("Unable to fetch AI recommendations. Please try again later.");
    }
  }

  return (
    <div className="max-w-2xl bg-white p-6 rounded shadow">
      <h2 className="text-xl mb-4">Create Finding</h2>
      <form onSubmit={submit}>
        <input
          className="w-full p-2 border mb-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="w-full p-2 border mb-2"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          className="w-full p-2 border mb-2"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <div className="flex gap-2 mb-2">
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
            className="border p-2"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border p-2"
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </div>
        <div className="mb-2">
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        </div>

        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Create
          </button>
          <button
            type="button"
            onClick={genAI}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Generate AI Description
          </button>
          <button
            type="button"
            onClick={recs}
            className="bg-gray-700 text-white px-4 py-2 rounded"
          >
            Get AI Recommendations
          </button>
        </div>
      </form>
    </div>
  );
}
