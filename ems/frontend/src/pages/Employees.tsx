import axios from 'axios'
import { useEffect, useState } from 'react'

type Department = { id: number; name: string }
type Employee = {
  id: number
  firstName: string
  lastName: string
  email: string
  phone?: string
  salary: number
  dateOfHire?: string
  departmentId: number
  department?: Department
}

export default function Employees() {
  const [items, setItems] = useState<Employee[]>([])
  const [form, setForm] = useState<Omit<Employee, 'id'>>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    salary: 0,
    dateOfHire: undefined,
    departmentId: 1,
  } as any)
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5100'
  const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }

  const load = async () => {
    const res = await axios.get<Employee[]>(`${baseUrl}/api/employees`, auth)
    setItems(res.data)
  }

  useEffect(() => {
    load()
  }, [])

  const create = async () => {
    await axios.post(`${baseUrl}/api/employees`, form, auth)
    await load()
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Employees</h2>
      <div style={{ display: 'grid', gap: 6, maxWidth: 600 }}>
        <input placeholder="First name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
        <input placeholder="Last name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
        <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Phone" value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input placeholder="Salary" type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: Number(e.target.value) })} />
        <input placeholder="DepartmentId" type="number" value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: Number(e.target.value) })} />
        <button onClick={create}>Add Employee</button>
      </div>
      <table style={{ width: '100%', marginTop: 16, borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th align="left">Name</th>
            <th align="left">Email</th>
            <th align="left">Department</th>
            <th align="left">Salary</th>
          </tr>
        </thead>
        <tbody>
          {items.map((e) => (
            <tr key={e.id}>
              <td>{e.firstName} {e.lastName}</td>
              <td>{e.email}</td>
              <td>{e.department?.name}</td>
              <td>{e.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
