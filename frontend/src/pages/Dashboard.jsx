import React, { useEffect, useState } from "react";
import API from "../services/api";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const severityColors = ["#2563eb", "#f59e0b", "#ef4444"];
const statusColors = {
  Open: "#ef4444",
  "In Progress": "#f59e0b",
  Resolved: "#22c55e",
};

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({ total: 0, open: 0, resolved: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const res = await API.get("/findings");
    const list = res.data;
    setData(list);
    setStats({
      total: list.length,
      open: list.filter((x) => x.status === "Open").length,
      resolved: list.filter((x) => x.status === "Resolved").length,
    });
  }

  const bySeverity = ["Low", "Medium", "High"].map((s) => ({
    name: s,
    value: data.filter((d) => d.severity === s).length,
  }));
  const byStatus = ["Open", "In Progress", "Resolved"].map((s) => ({
    name: s,
    value: data.filter((d) => d.status === s).length,
  }));

  return (
    <div>
      <h1 className="text-2xl mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          Total Findings: <b>{stats.total}</b>
        </div>
        <div className="bg-white p-4 rounded shadow">
          Open: <b>{stats.open}</b>
        </div>
        <div className="bg-white p-4 rounded shadow">
          Resolved: <b>{stats.resolved}</b>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="mb-2">By Severity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={bySeverity}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                label
              >
                {bySeverity.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={severityColors[index % severityColors.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="mb-2">By Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={byStatus}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" name="Findings" radius={[8, 8, 0, 0]}>
                {byStatus.map((entry) => (
                  <Cell key={entry.name} fill={statusColors[entry.name] || "#64748b"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
