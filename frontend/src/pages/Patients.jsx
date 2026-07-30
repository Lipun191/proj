import { useEffect, useState } from 'react';
import { FiPlusCircle, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { createPatient, deletePatient, getPatients, updatePatient } from '../services/api';

const emptyForm = { name: '', age: '', gender: 'Male', phone: '', email: '', address: '', doctor_id: 1 };

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const loadPatients = async () => {
    setLoading(true);
    try {
      const { data } = await getPatients();
      setPatients(data);
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to load patients.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadPatients(); }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const payload = { ...form, age: Number(form.age), doctor_id: Number(form.doctor_id) };
      if (editingId) {
        await updatePatient(editingId, payload);
        setMessage('Patient updated successfully.');
      } else {
        await createPatient(payload);
        setMessage('Patient created successfully.');
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadPatients();
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to save patient.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (patient) => {
    setEditingId(patient.id);
    setForm({ ...patient, age: patient.age, doctor_id: patient.doctor_id || 1 });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this patient?')) return;
    try {
      await deletePatient(id);
      setMessage('Patient deleted.');
      await loadPatients();
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to delete patient.');
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Patient records</p>
            <h2 className="text-xl font-semibold text-slate-900">Patients</h2>
          </div>
          <button onClick={() => { setEditingId(null); setForm(emptyForm); }} className="flex items-center gap-2 rounded-full bg-cyan-600 px-4 py-2 text-sm font-medium text-white">
            <FiPlusCircle /> Add Patient
          </button>
        </div>

        {message ? <div className="mt-4 rounded-xl bg-cyan-50 px-4 py-3 text-sm text-cyan-700">{message}</div> : null}

        {loading ? <div className="mt-6 text-sm text-slate-500">Loading patients...</div> : (
          <div className="mt-6 space-y-3">
            {patients.map((patient) => (
              <div key={patient.id} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
                <div>
                  <h3 className="font-semibold text-slate-900">{patient.name}</h3>
                  <p className="text-sm text-slate-500">Age {patient.age}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(patient)} className="rounded-full p-2 text-cyan-700 hover:bg-cyan-50"><FiEdit2 /></button>
                  <button onClick={() => handleDelete(patient.id)} className="rounded-full p-2 text-rose-600 hover:bg-rose-50"><FiTrash2 /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">{editingId ? 'Update patient' : 'Create patient'}</h3>
        <div className="mt-4 space-y-3">
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Age" type="number" value={form.age} onChange={(event) => setForm({ ...form, age: event.target.value })} required />
          <select className="w-full rounded-2xl border border-slate-200 px-3 py-2" value={form.gender} onChange={(event) => setForm({ ...form, gender: event.target.value })}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Phone" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Address" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Doctor ID" type="number" value={form.doctor_id} onChange={(event) => setForm({ ...form, doctor_id: event.target.value })} required />
          <button disabled={saving} className="w-full rounded-2xl bg-cyan-600 px-4 py-2 font-semibold text-white disabled:opacity-60">{saving ? 'Saving...' : editingId ? 'Update Patient' : 'Create Patient'}</button>
        </div>
      </form>
    </div>
  );
}
