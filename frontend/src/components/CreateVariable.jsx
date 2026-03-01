import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const CreateVariable = () => {
  const { token, role } = useAuth();
  const [name, setName] = useState("");

  if (role !== "ADMIN") return null;

  const createVariable = async () => {
    await fetch("http://localhost:5000/api/variables", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ name })
    });

    setName("");
    alert("Variable created");
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3 className="font-medium mb-2">Create Variable</h3>
      <input
        className="border p-2 w-full mb-2"
        placeholder="Variable name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        onClick={createVariable}
        className="bg-blue-600 text-white px-4 py-1 rounded"
      >
        Create
      </button>
    </div>
  );
};

export default CreateVariable;