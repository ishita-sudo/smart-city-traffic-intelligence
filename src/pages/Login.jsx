import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { ShieldAlert, Lock, Mail, Loader2, Navigation } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard'); // Redirect to traffic command center
    } catch (err) {
      setError('Invalid credentials. Access Denied.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 font-sans">
      {/* Branding */}
      <div className="mb-8 text-center">
        <div className="inline-flex p-3 bg-blue-600/20 rounded-2xl mb-4 border border-blue-500/30">
          <Navigation className="text-blue-400 w-10 h-10" />
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">CITY COMMAND</h1>
        <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest">Traffic Intelligence Portal</p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8">
          <h2 className="text-xl font-bold text-slate-100 mb-2">Personnel Authentication</h2>
          <p className="text-slate-500 text-sm mb-6">Please enter your credentials to access the grid.</p>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg flex items-center gap-3 text-red-400 text-sm">
              <ShieldAlert size={18} />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-slate-500" size={18} />
                <input
                  required
                  type="email"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                  placeholder="name@city.gov"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase ml-1">Access Key</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-500" size={18} />
                <input
                  required
                  type="password"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Login Button */}
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                "Authorize Access"
              )}
            </button>
          </form>
        </div>

        {/* Footer info */}
        <div className="bg-slate-800/50 p-4 text-center border-t border-slate-800">
          <p className="text-slate-500 text-sm mb-3">
            New here?{' '}
            <Link to="/signup" className="text-blue-400 hover:text-blue-200 font-semibold">
              Create an account
            </Link>
          </p>
          <p className="text-slate-500 text-xs">
            SECURE ACCESS PROTOCOL V2.42 <br /> 
            Authorized City Planning Personnel Only
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;