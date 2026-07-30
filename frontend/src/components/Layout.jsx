import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiLayout, FiUsers, FiUserPlus, FiActivity, FiCalendar, FiLogOut, FiMenu, FiX, FiUser } from 'react-icons/fi';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
  { to: '/', label: 'Dashboard', icon: FiLayout },
  { to: '/doctors', label: 'Doctors', icon: FiUserPlus },
  { to: '/patients', label: 'Patients', icon: FiUsers },
  { to: '/departments', label: 'Departments', icon: FiActivity },
  { to: '/appointments', label: 'Appointments', icon: FiCalendar },
  { to: '/users', label: 'Users', icon: FiUser },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        <aside className={`fixed inset-y-0 left-0 z-30 w-72 transform bg-slate-950 px-6 py-6 text-slate-100 shadow-2xl transition-transform duration-300 md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:static md:block`}>
          <div className="flex items-center justify-between md:justify-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">ClinicFlow</p>
              <h2 className="mt-1 text-2xl font-semibold">Care Center</h2>
            </div>
            <button className="rounded-full p-2 text-slate-300 hover:bg-slate-800 md:hidden" onClick={() => setSidebarOpen(false)}>
              <FiX size={20} />
            </button>
          </div>

          <nav className="mt-10 space-y-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 transition ${isActive ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-sm text-slate-400">Today</p>
            <p className="mt-2 text-lg font-semibold">12 appointments</p>
            <p className="mt-1 text-sm text-slate-400">3 urgent follow-ups</p>
          </div>
        </aside>

        <div className="flex-1">
          <header className="border-b border-slate-200 bg-white/80 px-4 py-4 backdrop-blur md:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button className="rounded-full border border-slate-200 p-2 text-slate-700 md:hidden" onClick={() => setSidebarOpen(true)}>
                  <FiMenu size={20} />
                </button>
                <div>
                  <p className="text-sm text-slate-500">Welcome back</p>
                  <h1 className="text-xl font-semibold text-slate-900">{user?.email ? `Hello, ${user.email}` : 'Clinic dashboard'}</h1>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden rounded-full bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-700 md:block">24/7 Support</div>
                <button onClick={handleLogout} className="flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white">
                  <FiLogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          </header>

          <main className="p-4 md:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
