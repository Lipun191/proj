import { useEffect, useState } from 'react';
import { FiUsers, FiUserPlus, FiCalendar, FiActivity } from 'react-icons/fi';
import { getHealthStatus } from '../api/clinicApi';

const cards = [
  { title: 'Patients', value: '1,248', icon: FiUsers, accent: 'from-cyan-500 to-blue-500' },
  { title: 'Doctors', value: '48', icon: FiUserPlus, accent: 'from-blue-600 to-indigo-600' },
  { title: 'Appointments', value: '312', icon: FiCalendar, accent: 'from-sky-500 to-cyan-500' },
  { title: 'Care Rating', value: '4.9/5', icon: FiActivity, accent: 'from-emerald-500 to-teal-500' },
];

const appointments = [
  { patient: 'Ava Patel', doctor: 'Dr. Smith', time: '09:30 AM', status: 'Confirmed' },
  { patient: 'Noah Khan', doctor: 'Dr. Chen', time: '10:45 AM', status: 'Pending' },
  { patient: 'Mia Gomez', doctor: 'Dr. Rao', time: '12:00 PM', status: 'Confirmed' },
];

export default function Dashboard() {
  const [apiStatus, setApiStatus] = useState('Checking API...');

  useEffect(() => {
    getHealthStatus()
      .then(() => setApiStatus('Backend connected'))
      .catch(() => setApiStatus('Backend unavailable'));
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-cyan-100 bg-white p-4 shadow-sm">
        <p className="text-sm font-medium text-cyan-700">{apiStatus}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ title, value, icon: Icon, accent }) => (
          <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white`}>
              <Icon size={20} />
            </div>
            <p className="mt-4 text-sm text-slate-500">{title}</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Today's schedule</p>
              <h2 className="text-xl font-semibold text-slate-900">Appointments Overview</h2>
            </div>
            <button className="rounded-full bg-cyan-600 px-4 py-2 text-sm font-medium text-white">View All</button>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Patient</th>
                  <th className="px-4 py-3">Doctor</th>
                  <th className="px-4 py-3">Time</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((item) => (
                  <tr key={item.patient} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-medium text-slate-800">{item.patient}</td>
                    <td className="px-4 py-3">{item.doctor}</td>
                    <td className="px-4 py-3">{item.time}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-cyan-600 to-blue-700 p-6 text-white shadow-sm">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Care focus</p>
          <h2 className="mt-2 text-2xl font-semibold">Patient satisfaction is rising</h2>
          <p className="mt-3 text-sm text-cyan-50/90">New digital check-ins, faster response times, and integrated follow-ups are keeping care teams efficient.</p>
          <div className="mt-6 rounded-2xl bg-white/15 p-4">
            <p className="text-sm text-cyan-100">Weekly growth</p>
            <p className="mt-2 text-3xl font-semibold">+18%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
