import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import FindingsList from "./pages/FindingsList";
import CreateFinding from "./pages/CreateFinding";
import EditFinding from "./pages/EditFinding";
import FindingDetails from "./pages/FindingDetails";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-100">
        <Header />
        <div className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/findings" element={<FindingsList />} />
            <Route path="/findings/new" element={<CreateFinding />} />
            <Route path="/findings/:id/edit" element={<EditFinding />} />
            <Route path="/findings/:id" element={<FindingDetails />} />
          </Routes>
        </div>
      </div>
    </ProtectedRoute>
  );
}
