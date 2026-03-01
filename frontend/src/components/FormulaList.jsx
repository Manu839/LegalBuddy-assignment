import { useEffect, useState } from "react";
import {
  fetchFormulas,
  updateFormula,
  deleteFormula
} from "../api/formula.api";
import { useAuth } from "../context/AuthContext";
import FormulaRunner from "./FormulaRunner";

const FormulaList = () => {
  const { token, role } = useAuth();
  const [formulas, setFormulas] = useState([]);
  const [editingFormula, setEditingFormula] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    setLoading(true);
    fetchFormulas(token)
      .then(setFormulas)
      .finally(() => setLoading(false));
  }, [token]);

  const handleDelete = async (id) => {
    const ok = window.confirm(
      "Are you sure you want to delete this formula?"
    );
    if (!ok) return;

    await deleteFormula(id, token);
    setFormulas((prev) => prev.filter((f) => f._id !== id));
  };

  const handleUpdate = async () => {
    await updateFormula(
      editingFormula._id,
      {
        name: editingFormula.name,
        operation: editingFormula.operation,
        targetType: editingFormula.targetType,
        targetVariableId: editingFormula.targetVariableId
      },
      token
    );

    setEditingFormula(null);
    const updated = await fetchFormulas(token);
    setFormulas(updated);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-6">
      {/* Header */}
      <div className="mb-5">
        <h3 className="text-xl font-semibold">Formulas</h3>
        <p className="text-sm text-gray-500">
          Manage and execute formula templates
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-sm text-gray-500">Loading formulas…</p>
      )}

      {/* Empty */}
      {!loading && formulas.length === 0 && (
        <p className="text-sm text-gray-500">
          No formulas created yet.
        </p>
      )}

      {/* List */}
      <ul className="space-y-4">
        {formulas.map((f) => (
          <li
            key={f._id}
            className="border rounded-lg p-4 bg-gray-50"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="font-medium text-gray-800">
                  {f.name}
                </div>
                <div className="text-xs text-gray-500">
                  Operation: {f.operation} · Target: {f.targetType}
                </div>
              </div>

              <div className="flex gap-2">
                {/* Edit */}
                {role !== "VIEWER" && (
                  <button
                    onClick={() => setEditingFormula(f)}
                    className="px-3 py-1 text-sm rounded bg-yellow-500 text-white hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                )}

                {/* Delete */}
                {role === "ADMIN" && (
                  <button
                    onClick={() => handleDelete(f._id)}
                    className="px-3 py-1 text-sm rounded bg-red-600 text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>

            {/* Run */}
            <FormulaRunner formula={f} />
          </li>
        ))}
      </ul>

      {/* Edit Panel */}
      {editingFormula && (
        <div className="mt-8 border rounded-lg bg-gray-100 p-5">
          <h4 className="font-semibold mb-4">Edit Formula</h4>

          <div className="space-y-3">
            <input
              className="border p-2 w-full rounded"
              value={editingFormula.name}
              onChange={(e) =>
                setEditingFormula({
                  ...editingFormula,
                  name: e.target.value
                })
              }
            />

            <select
              className="border p-2 w-full rounded"
              value={editingFormula.operation}
              onChange={(e) =>
                setEditingFormula({
                  ...editingFormula,
                  operation: e.target.value
                })
              }
            >
              <option value="SUM">Sum</option>
              <option value="MULTIPLY">Multiply</option>
            </select>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={handleUpdate}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Save Changes
            </button>
            <button
              onClick={() => setEditingFormula(null)}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormulaList;