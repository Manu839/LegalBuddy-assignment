import { useEffect, useState } from "react";
import { fetchVariables, createFormula } from "../api/formula.api";
import { useAuth } from "../context/AuthContext";
import TargetTypeSelect from "./TargetTypeSelect";
import VariableSelect from "./VariableSelect";

const FormulaBuilder = () => {
  const { token, role } = useAuth();

  const [name, setName] = useState("");
  const [operation, setOperation] = useState("SUM");
  const [targetType, setTargetType] = useState("VALUE");
  const [targetVariableId, setTargetVariableId] = useState("");
  const [variables, setVariables] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (token) {
      fetchVariables(token).then(setVariables);
    }
  }, [token]);

  // Reset variable when target type changes
  useEffect(() => {
    if (targetType !== "VARIABLE") {
      setTargetVariableId("");
    }
  }, [targetType]);

  // 🔐 Only ADMIN & EDITOR can create templates
  if (role === "VIEWER") return null;

  const handleSave = async () => {
    if (!name.trim()) {
      setError("Formula name is required");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await createFormula(
        {
          name: name.trim(),
          operation,
          targetType,
          targetVariableId:
            targetType === "VARIABLE" ? targetVariableId : null
        },
        token
      );

      setName("");
      setOperation("SUM");
      setTargetType("VALUE");
      setTargetVariableId("");
    } catch {
      setError("Failed to create formula");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold">Create Formula</h2>
        <p className="text-sm text-gray-500">
          Define a reusable formula template
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-2 rounded">
          {error}
        </div>
      )}

      {/* Formula Name */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Formula Name
        </label>
        <input
          className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g. Total Contract Value"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {/* Operation */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Operation
        </label>
        <select
          className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          <option value="SUM">Sum</option>
          <option value="MULTIPLY">Multiply</option>
        </select>
      </div>

      {/* Target Type */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Target Type
        </label>
        <TargetTypeSelect
          value={targetType}
          onChange={setTargetType}
        />
      </div>

      {/* Target Variable */}
      {targetType === "VARIABLE" && (
        <div>
          <label className="block text-sm font-medium mb-1">
            Target Variable
          </label>
          <VariableSelect
            variables={variables}
            onChange={setTargetVariableId}
          />
        </div>
      )}

      {/* Save */}
      <button
        onClick={handleSave}
        disabled={loading}
        className={`w-full py-2 rounded font-medium text-white transition
          ${loading
            ? "bg-blue-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
          }`}
      >
        {loading ? "Saving…" : "Save Formula Template"}
      </button>
    </div>
  );
};

export default FormulaBuilder;