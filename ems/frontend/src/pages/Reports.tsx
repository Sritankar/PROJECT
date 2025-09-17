import axios from 'axios'

export default function Reports() {
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5100'
  const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }

  const download = async (kind: 'pdf'|'excel') => {
    const url = kind === 'pdf' ? `${baseUrl}/api/reports/employees/pdf` : `${baseUrl}/api/reports/employees/excel`
    const res = await axios.get(url, { ...auth, responseType: 'blob' })
    const blob = new Blob([res.data], { type: res.headers['content-type'] })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = kind === 'pdf' ? 'employee-directory.pdf' : 'employee-directory.xlsx'
    a.click()
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Reports</h2>
      <button onClick={() => download('pdf')}>Download Employee Directory (PDF)</button>
      <button onClick={() => download('excel')} style={{ marginLeft: 8 }}>Download (Excel)</button>
    </div>
  )
}
