import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useParams, Link } from "react-router-dom";

export default function FindingDetails() {
  const { id } = useParams();
  const [f, setF] = useState(null);

  useEffect(() => {
    API.get(`/findings/${id}`).then((r) => setF(r.data));
  }, [id]);

  if (!f) return <div>Loading...</div>;

  return (
    <div className="bg-white p-6 rounded shadow max-w-3xl">
      <h2 className="text-xl mb-2">{f.title}</h2>
      <p className="mb-2">{f.description}</p>
      <p className="mb-2">
        <b>Category:</b> {f.category}
      </p>
      <p className="mb-2">
        <b>Severity:</b> {f.severity}
      </p>
      <p className="mb-2">
        <b>Status:</b> {f.status}
      </p>
      {f.attachment && (
        <p className="mb-2">
          Attachment:{" "}
          <a
            href={`http://localhost:8080/uploads/${f.attachment}`}
            target="_blank"
          >
            Download
          </a>
        </p>
      )}
      <div className="mt-4">
        <Link
          to={`/findings/${f.id}/edit`}
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          Edit
        </Link>
      </div>
    </div>
  );
}
