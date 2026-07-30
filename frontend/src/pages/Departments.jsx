import { useEffect, useState } from 'react';
import { FiPlusCircle, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { createDepartment, deleteDepartment, getDepartments, updateDepartment } from '../services/api';

const emptyForm = { name: '', description: '' };

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const loadDepartments = async () => {
    setLoading(true);
    try {
      const { data } = await getDepartments();
      setDepartments(data);
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to load departments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadDepartments(); }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      if (editingId) {
        await updateDepartment(editingId, form);
        setMessage('Department updated successfully.');
      } else {
        await createDepartment(form);
        setMessage('Department created successfully.');
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadDepartments();
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to save department.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (department) => {
    setEditingId(department.id);
    setForm({ name: department.name, description: department.description || '' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this department?')) return;
    try {
      await deleteDepartment(id);
      setMessage('Department deleted.');
      await loadDepartments();
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to delete department.');
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Clinical units</p>
            <h2 className="text-xl font-semibold text-slate-900">Departments</h2>
          </div>
          <button onClick={() => { setEditingId(null); setForm(emptyForm); }} className="flex items-center gap-2 rounded-full bg-cyan-600 px-4 py-2 text-sm font-medium text-white">
            <FiPlusCircle /> Add Department
          </button>
        </div>

        {message ? <div className="mt-4 rounded-xl bg-cyan-50 px-4 py-3 text-sm text-cyan-700">{message}</div> : null}

        {loading ? <div className="mt-6 text-sm text-slate-500">Loading departments...</div> : (
          <div className="mt-6 space-y-3">
            {departments.map((dept) => (
              <div key={dept.id} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
                <div>
                  <h3 className="font-semibold text-slate-900">{dept.name}</h3>
                  <p className="text-sm text-slate-500">{dept.description || 'No description'}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(dept)} className="rounded-full p-2 text-cyan-700 hover:bg-cyan-50"><FiEdit2 /></button>
                  <button onClick={() => handleDelete(dept.id)} className="rounded-full p-2 text-rose-600 hover:bg-rose-50"><FiTrash2 /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">{editingId ? 'Update department' : 'Create department'}</h3>
        <div className="mt-4 space-y-3">
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          <textarea className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} rows="4" />
          <button disabled={saving} className="w-full rounded-2xl bg-cyan-600 px-4 py-2 font-semibold text-white disabled:opacity-60">{saving ? 'Saving...' : editingId ? 'Update Department' : 'Create Department'}</button>
        </div>
      </form>
    </div>
  );
}
