import { useAuth } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";

function App() {
  const { token } = useAuth();

  return token ? <Dashboard /> : <Login />;
}

export default App;