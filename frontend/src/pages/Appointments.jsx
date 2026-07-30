import { useEffect, useState } from 'react';
import { FiPlusCircle, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { createAppointment, deleteAppointment, getAppointments, updateAppointment } from '../services/api';

const emptyForm = { patient_id: '', doctor_id: '', appointment_date: '', appointment_time: '', reason: '', status: 'Scheduled' };

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const loadAppointments = async () => {
    setLoading(true);
    try {
      const { data } = await getAppointments();
      setAppointments(data);
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to load appointments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAppointments(); }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const payload = { ...form, patient_id: Number(form.patient_id), doctor_id: Number(form.doctor_id) };
      if (editingId) {
        await updateAppointment(editingId, payload);
        setMessage('Appointment updated successfully.');
      } else {
        await createAppointment(payload);
        setMessage('Appointment created successfully.');
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadAppointments();
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to save appointment.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (appointment) => {
    setEditingId(appointment.id);
    setForm({
      patient_id: appointment.patient_id || '',
      doctor_id: appointment.doctor_id || '',
      appointment_date: appointment.appointment_date || '',
      appointment_time: appointment.appointment_time || '',
      reason: appointment.reason || '',
      status: appointment.status || 'Scheduled',
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this appointment?')) return;
    try {
      await deleteAppointment(id);
      setMessage('Appointment deleted.');
      await loadAppointments();
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to delete appointment.');
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Scheduling</p>
            <h2 className="text-xl font-semibold text-slate-900">Appointments</h2>
          </div>
          <button onClick={() => { setEditingId(null); setForm(emptyForm); }} className="flex items-center gap-2 rounded-full bg-cyan-600 px-4 py-2 text-sm font-medium text-white">
            <FiPlusCircle /> Add Appointment
          </button>
        </div>

        {message ? <div className="mt-4 rounded-xl bg-cyan-50 px-4 py-3 text-sm text-cyan-700">{message}</div> : null}

        {loading ? <div className="mt-6 text-sm text-slate-500">Loading appointments...</div> : (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Patient</th>
                  <th className="px-4 py-3">Doctor</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((item) => (
                  <tr key={item.id} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-medium text-slate-800">{item.id}</td>
                    <td className="px-4 py-3">{item.patient_id}</td>
                    <td className="px-4 py-3">{item.doctor_id}</td>
                    <td className="px-4 py-3">{item.appointment_date}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(item)} className="rounded-full p-2 text-cyan-700 hover:bg-cyan-50"><FiEdit2 /></button>
                        <button onClick={() => handleDelete(item.id)} className="rounded-full p-2 text-rose-600 hover:bg-rose-50"><FiTrash2 /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">{editingId ? 'Update appointment' : 'Create appointment'}</h3>
        <div className="mt-4 space-y-3">
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Patient ID" type="number" value={form.patient_id} onChange={(event) => setForm({ ...form, patient_id: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Doctor ID" type="number" value={form.doctor_id} onChange={(event) => setForm({ ...form, doctor_id: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" type="date" value={form.appointment_date} onChange={(event) => setForm({ ...form, appointment_date: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" type="time" value={form.appointment_time} onChange={(event) => setForm({ ...form, appointment_time: event.target.value })} required />
          <textarea className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Reason" value={form.reason} onChange={(event) => setForm({ ...form, reason: event.target.value })} rows="3" />
          <select className="w-full rounded-2xl border border-slate-200 px-3 py-2" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <button disabled={saving} className="w-full rounded-2xl bg-cyan-600 px-4 py-2 font-semibold text-white disabled:opacity-60">{saving ? 'Saving...' : editingId ? 'Update Appointment' : 'Create Appointment'}</button>
        </div>
      </form>
    </div>
  );
}
