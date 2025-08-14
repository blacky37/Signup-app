import { useNavigate } from "react-router-dom";
import { getUser, logout } from "../services/auth";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <h1 className="text-3xl font-bold mb-6">Bienvenue, {user?.email} 🎉</h1>
      <button
        onClick={handleLogout}
        className="px-4 py-2 rounded bg-red-600 text-white"
      >
        Déconnexion
      </button>
    </div>
  );
}
