import CreateVariable from "../components/CreateVariable";
import VariableList from "../components/VariableList";
import FormulaBuilder from "../components/FormulaBuilder";
import FormulaList from "../components/FormulaList";
import { useAuth } from "../context/AuthContext";


const Dashboard = () => {
      const { logout, role } = useAuth();
  return (
        <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Formula Dashboard</h2>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Role: {role}</span>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </div>
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-2xl mx-auto">
      <CreateVariable />     {/* 👑 ADMIN only */}
      <VariableList />       {/* 👑 ADMIN only */}
      <FormulaBuilder />
      <FormulaList />
      </div>
    </div>

</div>
  );
};

export default Dashboard;