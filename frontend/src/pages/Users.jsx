import { useEffect, useState } from 'react';
import { FiPlusCircle, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { createUser, deleteUser, getUsers, updateUser } from '../services/api';

const emptyForm = { email: '', username: '', full_name: '', password: '', is_active: true, is_superuser: false };

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const loadUsers = async () => {
    setLoading(true);
    try {
      const { data } = await getUsers();
      setUsers(data);
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      if (editingId) {
        await updateUser(editingId, form);
        setMessage('User updated successfully.');
      } else {
        await createUser(form);
        setMessage('User created successfully.');
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadUsers();
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to save user.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setForm({
      email: user.email,
      username: user.username,
      full_name: user.full_name || '',
      password: '',
      is_active: user.is_active,
      is_superuser: user.is_superuser,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await deleteUser(id);
      setMessage('User deleted.');
      await loadUsers();
    } catch (error) {
      setMessage(error?.response?.data?.detail || 'Unable to delete user.');
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Access management</p>
            <h2 className="text-xl font-semibold text-slate-900">Users</h2>
          </div>
          <button onClick={() => { setEditingId(null); setForm(emptyForm); }} className="flex items-center gap-2 rounded-full bg-cyan-600 px-4 py-2 text-sm font-medium text-white">
            <FiPlusCircle /> New User
          </button>
        </div>

        {message ? <div className="mt-4 rounded-xl bg-cyan-50 px-4 py-3 text-sm text-cyan-700">{message}</div> : null}

        {loading ? <div className="mt-6 text-sm text-slate-500">Loading users...</div> : (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Username</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-t border-slate-100">
                    <td className="px-4 py-3 font-medium text-slate-800">{user.full_name || user.username}</td>
                    <td className="px-4 py-3">{user.username}</td>
                    <td className="px-4 py-3">{user.is_active ? 'Active' : 'Inactive'}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(user)} className="rounded-full p-2 text-cyan-700 hover:bg-cyan-50"><FiEdit2 /></button>
                        <button onClick={() => handleDelete(user.id)} className="rounded-full p-2 text-rose-600 hover:bg-rose-50"><FiTrash2 /></button>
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
        <h3 className="text-lg font-semibold text-slate-900">{editingId ? 'Update user' : 'Create user'}</h3>
        <div className="mt-4 space-y-3">
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Username" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} required />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Full name" value={form.full_name} onChange={(event) => setForm({ ...form, full_name: event.target.value })} />
          <input className="w-full rounded-2xl border border-slate-200 px-3 py-2" placeholder="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required={!editingId} />
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" checked={form.is_active} onChange={(event) => setForm({ ...form, is_active: event.target.checked })} />
            Active account
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" checked={form.is_superuser} onChange={(event) => setForm({ ...form, is_superuser: event.target.checked })} />
            Superuser
          </label>
          <button disabled={saving} className="w-full rounded-2xl bg-cyan-600 px-4 py-2 font-semibold text-white disabled:opacity-60">
            {saving ? 'Saving...' : editingId ? 'Update User' : 'Create User'}
          </button>
        </div>
      </form>
    </div>
  );
}
