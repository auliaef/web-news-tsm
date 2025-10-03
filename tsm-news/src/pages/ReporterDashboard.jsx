import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const ReporterDashboard = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Reporter Dashboard</h1>
      <p>Selamat datang, <span className="font-semibold">{user?.email}</span> ✍️</p>

      <button
        onClick={handleLogout}
        className="mt-6 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
      >
        Logout
      </button>
    </div>
  );
};

export default ReporterDashboard;
