import { FormEvent, useEffect, useState } from 'react';
import api from '../lib/api';

export interface Department { id: number; name: string; description?: string }

export default function DepartmentsPage() {
  const [items, setItems] = useState<Department[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  async function load() {
    const res = await api.get<Department[]>('/departments');
    setItems(res.data);
  }

  useEffect(() => { load(); }, []);

  async function add(e: FormEvent) {
    e.preventDefault();
    const res = await api.post<Department>('/departments', { name, description });
    setItems(prev => [...prev, res.data]);
    setName('');
    setDescription('');
  }

  async function remove(id: number) {
    await api.delete(`/departments/${id}`);
    setItems(prev => prev.filter(i => i.id !== id));
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Departments</h2>
      <form onSubmit={add} className="flex gap-2 mb-4">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="border px-2 py-1 rounded" />
        <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" className="border px-2 py-1 rounded flex-1" />
        <button className="bg-blue-600 text-white px-3 rounded">Add</button>
      </form>
      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">Name</th>
            <th className="p-2">Description</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(d => (
            <tr key={d.id} className="border-t">
              <td className="p-2">{d.name}</td>
              <td className="p-2">{d.description}</td>
              <td className="p-2">
                <button onClick={() => remove(d.id)} className="text-sm text-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

