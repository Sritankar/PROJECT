import axios from 'axios'
import { useState } from 'react'

export default function Attendance() {
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5100'
  const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
  const [employeeId, setEmployeeId] = useState<number>(1)
  const [status, setStatus] = useState<string>('Present')

  const mark = async () => {
    await axios.post(`${baseUrl}/api/attendance`, {
      employeeId,
      date: new Date().toISOString().slice(0,10),
      status
    }, auth)
    alert('Attendance marked')
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Attendance</h2>
      <div style={{ display: 'flex', gap: 8 }}>
        <input type="number" value={employeeId} onChange={(e) => setEmployeeId(Number(e.target.value))} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Present</option>
          <option>Absent</option>
          <option>Leave</option>
        </select>
        <button onClick={mark}>Mark Today</button>
      </div>
    </div>
  )
}
