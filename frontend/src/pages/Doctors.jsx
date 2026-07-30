import { useEffect, useState } from 'react';
import { FiPlusCircle, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { createDoctor, deleteDoctor, getDoctors, updateDoctor } from '../services/api';

const emptyForm = { name: '', specialization: '', experience: '', email: '', phone: '', department_id: 1 };

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const loadDoctors = async () => {
    setLoading(true);
    try {
      const { data } = await getDoctors();
      setDoctors(data);
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to load doctors.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadDoctors(); }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const payload = { ...form, experience: Number(form.experience), department_id: Number(form.department_id) };
      if (editingId) {
        await updateDoctor(editingId, payload);
        setMessage('Doctor updated successfully.');
      } else {
        await createDoctor(payload);
        setMessage('Doctor created successfully.');
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadDoctors();
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to save doctor.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (doctor) => {
    setEditingId(doctor.id);
    setForm({ ...doctor, department_id: doctor.department_id || 1 });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this doctor?')) return;
    try {
      await deleteDoctor(id);
      setMessage('Doctor deleted.');
      await loadDoctors();
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to delete doctor.');
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Medical staff</p>
            <h2 className="text-xl font-semibold text-slate-900">Doctors</h2>
          </div>
          <button onClick={() => { setEditingId(null); setForm(emptyForm); }} className="flex items-center gap-2 rounded-full bg-cyan-600 px-4 py-2 text-sm font-medium text-white">
            <FiPlusCircle /> Add Doctor
          </button>
        </div>

        {message ? <div className="mt-4 rounded-xl bg-cyan-50 px-4 py-3 text-sm text-cyan-700">{message}</div> : null}

        {loading ? <div className="mt-6 text-sm text-slate-500">Loading doctors...</div> : (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Specialization</th>
                  <th className="px-4 py-3">Experience</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((doctor) => (
                  <tr key={doctor.id} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-medium text-slate-800">{doctor.name}</td>
                    <td className="px-4 py-3">{doctor.specialization}</td>
                    <td className="px-4 py-3">{doctor.experience} yrs</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(doctor)} className="rounded-full p-2 text-cyan-700 hover:bg-cyan-50"><FiEdit2 /></button>
                        <button onClick={() => handleDelete(doctor.id)} className="rounded-full p-2 text-rose-600 hover:bg-rose-50"><FiTrash2 /></button>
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
        <h3 className="text-lg font-semibold text-slate-900">{editingId ? 'Update doctor' : 'Create doctor'}</h3>
        <div className="mt-4 space-y-3">
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Specialization" value={form.specialization} onChange={(event) => setForm({ ...form, specialization: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Experience years" type="number" value={form.experience} onChange={(event) => setForm({ ...form, experience: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Phone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Department ID" type="number" value={form.department_id} onChange={(event) => setForm({ ...form, department_id: event.target.value })} required />
          <button disabled={saving} className="w-full rounded-2xl bg-cyan-600 px-4 py-2 font-semibold text-white disabled:opacity-60">{saving ? 'Saving...' : editingId ? 'Update Doctor' : 'Create Doctor'}</button>
        </div>
      </form>
    </div>
  );
}
