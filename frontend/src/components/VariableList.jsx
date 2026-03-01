import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const VariableList = () => {
  const { token, role } = useAuth();
  const [variables, setVariables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;

    setLoading(true);
    fetch("http://localhost:5000/api/variables", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setVariables(data);
        setError("");
      })
      .catch(() => {
        setError("Failed to load variables");
      })
      .finally(() => setLoading(false));
  }, [token]);

  // 🔐 Admin-only UI
  if (role !== "ADMIN") return null;

  const deleteVar = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this variable?\nThis action cannot be undone."
    );
    if (!confirmed) return;

    try {
      setDeletingId(id);

      await fetch(`http://localhost:5000/api/variables/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });

      setVariables((prev) => prev.filter(v => v._id !== id));
    } catch {
      alert("Failed to delete variable");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow mt-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold">Variables</h3>
        <p className="text-sm text-gray-500">
          Manage target variables used by formulas
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-sm text-gray-500">Loading variables…</p>
      )}

      {/* Error */}
      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-2 rounded mb-3">
          {error}
        </div>
      )}

      {/* Empty state */}
      {!loading && variables.length === 0 && (
        <p className="text-sm text-gray-500">
          No variables created yet.
        </p>
      )}

      {/* List */}
      <div className="space-y-2">
        {variables.map(v => (
          <div
            key={v._id}
            className="flex justify-between items-center border rounded px-3 py-2"
          >
            <span className="text-sm font-medium">{v.name}</span>

            <button
              onClick={() => deleteVar(v._id)}
              disabled={deletingId === v._id}
              className={`text-sm px-3 py-1 rounded transition
                ${deletingId === v._id
                  ? "bg-red-300 cursor-not-allowed"
                  : "bg-red-600 hover:bg-red-700 text-white"
                }`}
            >
              {deletingId === v._id ? "Deleting…" : "Delete"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VariableList;