const TargetTypeSelect = ({ value, onChange }) => {
  return (
    <select
      className="border p-2 w-full rounded"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="VALUE">Value</option>
      <option value="VARIABLE">Variable</option>
      <option value="CALC">Calc</option>
    </select>
  );
};

export default TargetTypeSelect;