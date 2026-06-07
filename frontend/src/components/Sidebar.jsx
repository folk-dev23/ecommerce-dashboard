import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-gray-800 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-white text-xl font-bold">🛒 E-Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">{user?.name}</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-2">
        <Link
          to="/"
          className="flex items-center gap-3 text-gray-300 hover:text-white hover:bg-gray-700 px-4 py-3 rounded-lg transition"
        >
          📊 Dashboard
        </Link>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="w-full text-gray-400 hover:text-white hover:bg-gray-700 px-4 py-3 rounded-lg transition text-left"
        >
          🚪 ออกจากระบบ
        </button>
      </div>
    </div>
  );
};

export default Sidebar;