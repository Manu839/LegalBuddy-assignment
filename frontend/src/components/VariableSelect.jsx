const VariableSelect = ({ variables, onChange }) => {
  return (
    <select
      className="border p-2 w-full rounded"
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Select Variable</option>
      {variables.map((v) => (
        <option key={v._id} value={v._id}>
          {v.name}
        </option>
      ))}
    </select>
  );
};

export default VariableSelect;