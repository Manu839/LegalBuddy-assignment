import { useState } from "react";
import { runFormula } from "../api/formula.api";
import { useAuth } from "../context/AuthContext";

const FormulaRunner = ({ formula }) => {
  const { token } = useAuth();
  const [inputs, setInputs] = useState([0, 0]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateInput = (index, value) => {
    const updated = [...inputs];
    updated[index] = Number(value);
    setInputs(updated);
  };

  const addInput = () => setInputs([...inputs, 0]);

  const removeInput = (index) => {
    if (inputs.length === 1) return;
    setInputs(inputs.filter((_, i) => i !== index));
  };

  const handleRun = async () => {
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const data = await runFormula(formula._id, inputs, token);
      setResult(data.result);
    } catch {
      setError("Failed to run formula. Please check inputs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 bg-gray-50 border rounded-lg p-4">
      <h4 className="text-sm font-semibold mb-3 text-gray-700">
        Run Formula
      </h4>

      {/* Inputs */}
      <div className="space-y-2 mb-3">
        {inputs.map((v, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="number"
              value={v}
              onChange={(e) => updateInput(i, e.target.value)}
              className="border p-2 flex-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => removeInput(i)}
              disabled={inputs.length === 1}
              className={`px-3 rounded text-white
                ${inputs.length === 1
                  ? "bg-red-300 cursor-not-allowed"
                  : "bg-red-500 hover:bg-red-600"
                }`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={addInput}
        className="text-sm text-blue-600 hover:underline mb-4"
      >
        + Add another input
      </button>

      {/* Run */}
      <div>
        <button
          onClick={handleRun}
          disabled={loading}
          className={`px-4 py-1.5 rounded text-white font-medium transition
            ${loading
              ? "bg-green-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
            }`}
        >
          {loading ? "Running…" : "Run Formula"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-3 text-sm text-red-600 bg-red-50 p-2 rounded">
          {error}
        </div>
      )}

      {/* Result */}
      {result !== null && (
        <div className="mt-4 bg-white border rounded p-3 text-sm">
          <span className="font-medium text-gray-700">Result:</span>{" "}
          <span className="font-semibold">{result}</span>
        </div>
      )}
    </div>
  );
};

export default FormulaRunner;