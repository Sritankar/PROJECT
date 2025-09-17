import { FormEvent, useEffect, useMemo, useState } from 'react';
import api from '../lib/api';
import type { Department } from './DepartmentsPage';
import ReportsBar from './ReportsBar';

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  hireDate: string;
  salary: number;
  departmentId: number;
  department?: Department;
}

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [form, setForm] = useState<Partial<Employee>>({ hireDate: new Date().toISOString().slice(0, 10) });

  async function load() {
    const [er, dr] = await Promise.all([
      api.get<Employee[]>('/employees'),
      api.get<Department[]>('/departments')
    ]);
    setEmployees(er.data);
    setDepartments(dr.data);
  }

  useEffect(() => { load(); }, []);

  function onChange<K extends keyof Employee>(key: K, value: Employee[K]) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  async function add(e: FormEvent) {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email || !form.departmentId) return;
    const res = await api.post<Employee>('/employees', form);
    setEmployees(prev => [...prev, res.data]);
    setForm({ hireDate: new Date().toISOString().slice(0, 10) });
  }

  async function remove(id: number) {
    await api.delete(`/employees/${id}`);
    setEmployees(prev => prev.filter(e => e.id !== id));
  }

  const totalSalary = useMemo(() => employees.reduce((s, e) => s + e.salary, 0), [employees]);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">Employees</h2>
        <div className="text-sm text-gray-700">Total payroll: ₹{totalSalary.toLocaleString()}</div>
      </div>

      <ReportsBar />

      <form onSubmit={add} className="grid grid-cols-2 gap-2 bg-white p-3 border rounded mb-4">
        <input placeholder="First name" className="border px-2 py-1 rounded" value={form.firstName || ''} onChange={e => onChange('firstName', e.target.value)} />
        <input placeholder="Last name" className="border px-2 py-1 rounded" value={form.lastName || ''} onChange={e => onChange('lastName', e.target.value)} />
        <input placeholder="Email" className="border px-2 py-1 rounded" value={form.email || ''} onChange={e => onChange('email', e.target.value)} />
        <input placeholder="Phone" className="border px-2 py-1 rounded" value={form.phone || ''} onChange={e => onChange('phone', e.target.value)} />
        <input type="date" className="border px-2 py-1 rounded" value={form.hireDate as string} onChange={e => onChange('hireDate', e.target.value)} />
        <input type="number" placeholder="Salary" className="border px-2 py-1 rounded" value={form.salary || 0} onChange={e => onChange('salary', Number(e.target.value))} />
        <select className="border px-2 py-1 rounded" value={form.departmentId || ''} onChange={e => onChange('departmentId', Number(e.target.value))}>
          <option value="" disabled>Select department</option>
          {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
        <div>
          <button className="bg-blue-600 text-white px-3 py-1 rounded">Add</button>
        </div>
      </form>

      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Department</th>
            <th className="p-2">Hire Date</th>
            <th className="p-2">Salary</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(e => (
            <tr key={e.id} className="border-t">
              <td className="p-2">{e.firstName} {e.lastName}</td>
              <td className="p-2">{e.email}</td>
              <td className="p-2">{e.department?.name}</td>
              <td className="p-2">{new Date(e.hireDate).toLocaleDateString()}</td>
              <td className="p-2">₹{e.salary.toLocaleString()}</td>
              <td className="p-2"><button onClick={() => remove(e.id)} className="text-sm text-red-600">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

