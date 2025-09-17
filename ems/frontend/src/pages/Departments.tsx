import axios from 'axios'
import { useEffect, useState } from 'react'

type Department = { id: number; name: string; description?: string }

export default function Departments() {
  const [items, setItems] = useState<Department[]>([])
  const [name, setName] = useState('')
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5100'
  const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }

  const load = async () => {
    const res = await axios.get<Department[]>(`${baseUrl}/api/departments`, auth)
    setItems(res.data)
  }
  useEffect(() => { load() }, [])

  const create = async () => {
    await axios.post(`${baseUrl}/api/departments`, { name }, auth)
    setName('')
    await load()
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Departments</h2>
      <div style={{ display: 'flex', gap: 8 }}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <button onClick={create}>Add</button>
      </div>
      <ul>
        {items.map(d => <li key={d.id}>{d.name}</li>)}
      </ul>
    </div>
  )
}
