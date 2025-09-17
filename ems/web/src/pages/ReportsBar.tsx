import api from '../lib/api';

export default function ReportsBar() {
  async function download(path: string, filename: string) {
    const res = await api.get(`/reports/${path}`, { responseType: 'blob' });
    const url = URL.createObjectURL(res.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div className="mb-4 flex gap-2">
      <button className="border rounded px-3" onClick={() => download('employees.xlsx', 'employees.xlsx')}>Export Excel</button>
      <button className="border rounded px-3" onClick={() => download('employees.pdf', 'employees.pdf')}>Export PDF</button>
    </div>
  );
}

