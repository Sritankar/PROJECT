import { FormEvent, useState } from 'react';
import api, { setAuthToken } from '../lib/api';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/auth/login', { username, password });
      const { token } = res.data as { token: string; username: string; role: string };
      localStorage.setItem('ems_token', token);
      localStorage.setItem('ems_username', username);
      setAuthToken(token);
      navigate('/');
    } catch (err) {
      setError('Invalid credentials');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={onSubmit} className="bg-white p-6 rounded shadow w-80">
        <h1 className="text-lg font-semibold mb-4">Login</h1>
        {error && <p className="text-sm text-red-600 mb-2">{error}</p>}
        <label className="block text-sm mb-1">Username</label>
        <input className="border rounded w-full px-2 py-1 mb-3" value={username} onChange={e => setUsername(e.target.value)} />
        <label className="block text-sm mb-1">Password</label>
        <input type="password" className="border rounded w-full px-2 py-1 mb-4" value={password} onChange={e => setPassword(e.target.value)} />
        <button disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-60">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}

