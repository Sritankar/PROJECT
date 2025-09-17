import { FormEvent, useEffect, useState } from 'react';
import api from '../lib/api';

interface EmployeeRef { id: number; firstName: string; lastName: string }
interface AttendanceRecord { id: number; employeeId: number; date: string; status: number }

export default function AttendancePage() {
  const [employees, setEmployees] = useState<EmployeeRef[]>([]);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [employeeId, setEmployeeId] = useState<number | ''>('' as any);
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState<number>(1);

  async function load() {
    const er = await api.get<EmployeeRef[]>('/employees');
    setEmployees(er.data.map(e => ({ id: e.id, firstName: e.firstName, lastName: e.lastName })));
  }

  async function search() {
    const res = await api.get<AttendanceRecord[]>('/attendance', { params: { employeeId, from: date, to: date } });
    setRecords(res.data);
  }

  useEffect(() => { load(); }, []);

  async function add(e: FormEvent) {
    e.preventDefault();
    if (!employeeId) return;
    await api.post('/attendance', { employeeId, date, status });
    await search();
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Attendance</h2>
      <form onSubmit={add} className="flex gap-2 mb-4">
        <select className="border px-2 py-1 rounded" value={employeeId} onChange={e => setEmployeeId(Number(e.target.value))}>
          <option value="">Select employee</option>
          {employees.map(e => <option key={e.id} value={e.id}>{e.firstName} {e.lastName}</option>)}
        </select>
        <input type="date" className="border px-2 py-1 rounded" value={date} onChange={e => setDate(e.target.value)} />
        <select className="border px-2 py-1 rounded" value={status} onChange={e => setStatus(Number(e.target.value))}>
          <option value={1}>Present</option>
          <option value={2}>Absent</option>
          <option value={3}>Leave</option>
        </select>
        <button className="bg-blue-600 text-white px-3 rounded">Add</button>
        <button type="button" onClick={search} className="px-3 rounded border">Search</button>
      </form>
      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">Employee</th>
            <th className="p-2">Date</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map(r => (
            <tr key={r.id} className="border-t">
              <td className="p-2">{employees.find(e => e.id === r.employeeId)?.firstName}</td>
              <td className="p-2">{new Date(r.date).toLocaleDateString()}</td>
              <td className="p-2">{r.status === 1 ? 'Present' : r.status === 2 ? 'Absent' : 'Leave'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

