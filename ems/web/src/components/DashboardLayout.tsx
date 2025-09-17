import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { setAuthToken } from '../lib/api';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const [username, setUsername] = useState<string>('');

  useEffect(() => {
    const token = localStorage.getItem('ems_token');
    if (!token) {
      navigate('/login');
      return;
    }
    setAuthToken(token);
    setUsername(localStorage.getItem('ems_username') || '');
  }, [navigate]);

  function logout() {
    localStorage.removeItem('ems_token');
    localStorage.removeItem('ems_username');
    setAuthToken(null);
    navigate('/login');
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded ${isActive ? 'bg-blue-600 text-white' : 'text-blue-700 hover:bg-blue-100'}`;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="font-semibold text-lg">EMS</Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">{username}</span>
            <button onClick={logout} className="text-sm text-red-600">Logout</button>
          </div>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-4 py-6">
        <nav className="flex gap-2 mb-6">
          <NavLink to="employees" className={linkClass}>Employees</NavLink>
          <NavLink to="departments" className={linkClass}>Departments</NavLink>
          <NavLink to="attendance" className={linkClass}>Attendance</NavLink>
        </nav>
        <Outlet />
      </div>
    </div>
  );
}

