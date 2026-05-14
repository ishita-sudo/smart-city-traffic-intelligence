import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { Home, Layers, Play, LogOut } from 'lucide-react';

const NavBar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="mb-6 rounded-2xl border border-slate-700 bg-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition">
          <Home size={16} /> Dashboard
        </Link>
        <Link to="/analytics" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition">
          <Layers size={16} /> Analytics
        </Link>
        <Link to="/simulation" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition">
          <Play size={16} /> Simulation
        </Link>
      </div>
      <button
        onClick={handleLogout}
        className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500 transition"
      >
        <LogOut size={16} /> Sign out
      </button>
    </div>
  );
};

export default NavBar;
