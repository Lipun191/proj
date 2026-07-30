import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiLock, FiMail } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.detail || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_#eff6ff,_#f8fbff_60%,_#ffffff)] px-4">
      <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl lg:flex">
        <div className="flex-1 bg-gradient-to-br from-cyan-700 to-blue-800 p-8 text-white lg:p-12">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Clinic Appointment System</p>
          <h1 className="mt-4 text-3xl font-semibold">Secure access for medical staff</h1>
          <p className="mt-4 max-w-md text-sm text-cyan-50/90">Manage appointments, patients, doctors, and departments from one elegant workspace.</p>
        </div>

        <div className="flex-1 p-8 lg:p-12">
          <h2 className="text-2xl font-semibold text-slate-900">Welcome back</h2>
          <p className="mt-2 text-sm text-slate-500">Sign in to continue to your dashboard</p>
          <p className="mt-2 rounded-2xl bg-cyan-50 px-3 py-2 text-sm text-cyan-700">Demo mode is enabled: any non-empty email and password will work.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                <FiMail className="text-slate-400" />
                <input className="w-full bg-transparent outline-none" type="text" placeholder="Enter any email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                <FiLock className="text-slate-400" />
                <input className="w-full bg-transparent outline-none" type="password" placeholder="Enter any password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              </div>
            </label>

            {error ? <div className="rounded-2xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</div> : null}
            <button disabled={loading} className="w-full rounded-2xl bg-cyan-600 py-3 font-semibold text-white transition hover:bg-cyan-700 disabled:opacity-60">{loading ? 'Signing in...' : 'Login'}</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;